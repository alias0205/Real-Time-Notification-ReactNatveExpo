import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useMemo, useState } from 'react';
import { Alert } from 'react-native';

import {
  fetchCurrentUser,
  fetchLeaveRequests,
  fetchNotifications,
  login,
  logout,
  markNotificationRead,
  register,
  reviewLeaveRequest,
  setApiToken,
  submitLeaveRequest,
} from '../api';
import { TOKEN_STORAGE_KEY } from '../constants/storage';
import { createEcho } from '../echo';
import type {
  AppNotification,
  AuthFormValues,
  AuthMode,
  LeaveFormValues,
  LeaveRequest,
  LeaveRequestStatus,
  RealtimeStatus,
  User,
} from '../types';
import { getErrorMessage } from '../utils/errors';

const defaultAuthForm: AuthFormValues = {
  name: '',
  email: 'user@example.com',
  password: 'password',
  password_confirmation: 'password',
};

const defaultLeaveForm: LeaveFormValues = {
  start_date: '2026-04-10',
  end_date: '2026-04-11',
  reason: 'Medical appointment and recovery day.',
};

export function useMobileAppController() {
  const [booting, setBooting] = useState(true);
  const [busy, setBusy] = useState(false);
  const [realtimeStatus, setRealtimeStatus] = useState<RealtimeStatus>('disconnected');
  const [authMode, setAuthMode] = useState<AuthMode>('login');
  const [token, setToken] = useState<string | null>(null);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [leaveRequests, setLeaveRequests] = useState<LeaveRequest[]>([]);
  const [notifications, setNotifications] = useState<AppNotification[]>([]);
  const [toastNotification, setToastNotification] = useState<AppNotification | null>(null);
  const [authForm, setAuthForm] = useState<AuthFormValues>(defaultAuthForm);
  const [leaveForm, setLeaveForm] = useState<LeaveFormValues>(defaultLeaveForm);

  const unreadCount = useMemo(
    () => notifications.filter((notification) => !notification.read_at).length,
    [notifications],
  );

  useEffect(() => {
    const restoreSession = async () => {
      const storedToken = await AsyncStorage.getItem(TOKEN_STORAGE_KEY);

      if (!storedToken) {
        setBooting(false);
        return;
      }

      try {
        await loadSession(storedToken);
      } catch {
        await clearSession();
      } finally {
        setBooting(false);
      }
    };

    restoreSession().catch(() => setBooting(false));
  }, []);

  useEffect(() => {
    if (!toastNotification) {
      return;
    }

    const timeoutId = setTimeout(() => {
      setToastNotification((current) => (current?.id === toastNotification.id ? null : current));
    }, 4000);

    return () => clearTimeout(timeoutId);
  }, [toastNotification]);

  useEffect(() => {
    if (!token || !currentUser) {
      setRealtimeStatus('disconnected');
      return;
    }

    const echo = createEcho(token);
    const channelName = `user.notifications.${currentUser.id}`;
    const connector = (echo as any).connector;
    const stopListeningToConnection = connector?.onConnectionChange?.((status: string) => {
      if (status === 'connected') {
        setRealtimeStatus('connected');
        return;
      }

      if (status === 'connecting' || status === 'reconnecting') {
        setRealtimeStatus('connecting');
        return;
      }

      if (status === 'failed') {
        setRealtimeStatus('failed');
        return;
      }

      setRealtimeStatus('disconnected');
    });

    setRealtimeStatus('connecting');
    const privateChannel = echo.private(channelName);

    privateChannel.listen('.notification.created', (event: { notification: AppNotification }) => {
      setNotifications((existing) => [
        event.notification,
        ...existing.filter((item) => item.id !== event.notification.id),
      ]);
      setToastNotification(event.notification);
      void loadDashboard();
    });

    return () => {
      if (typeof stopListeningToConnection === 'function') {
        stopListeningToConnection();
      }

      echo.leave(channelName);
      echo.disconnect();
      setRealtimeStatus('disconnected');
    };
  }, [currentUser, token]);

  const loadSession = async (nextToken: string) => {
    setApiToken(nextToken);
    const user = await fetchCurrentUser();
    setToken(nextToken);
    setCurrentUser(user);
    await AsyncStorage.setItem(TOKEN_STORAGE_KEY, nextToken);
    await loadDashboard();
  };

  const clearSession = async () => {
    setApiToken(null);
    setToken(null);
    setCurrentUser(null);
    setLeaveRequests([]);
    setNotifications([]);
    setToastNotification(null);
    await AsyncStorage.removeItem(TOKEN_STORAGE_KEY);
  };

  const loadDashboard = async () => {
    const [nextLeaveRequests, nextNotifications] = await Promise.all([
      fetchLeaveRequests(),
      fetchNotifications(),
    ]);

    setLeaveRequests(nextLeaveRequests);
    setNotifications(nextNotifications);
  };

  const handleAuthFormChange = (field: keyof AuthFormValues, value: string) => {
    setAuthForm((current) => ({ ...current, [field]: value }));
  };

  const handleLeaveFormChange = (field: keyof LeaveFormValues, value: string) => {
    setLeaveForm((current) => ({ ...current, [field]: value }));
  };

  const fillDemoAccount = (role: 'admin' | 'user') => {
    setAuthMode('login');
    setAuthForm((current) => ({
      ...current,
      email: role === 'admin' ? 'admin@example.com' : 'user@example.com',
      password: 'password',
    }));
  };

  const handleAuthSubmit = async () => {
    setBusy(true);

    try {
      const response =
        authMode === 'login'
          ? await login({ email: authForm.email, password: authForm.password })
          : await register(authForm);

      await loadSession(response.token);
    } catch (error) {
      Alert.alert('Authentication failed', getErrorMessage(error));
    } finally {
      setBusy(false);
      setBooting(false);
    }
  };

  const handleLogout = async () => {
    setBusy(true);

    try {
      await logout();
    } catch {
      // The local session still needs to be cleared if the API is unavailable.
    } finally {
      await clearSession();
      setBusy(false);
    }
  };

  const handleLeaveSubmit = async () => {
    setBusy(true);

    try {
      await submitLeaveRequest(leaveForm);
      await loadDashboard();
      Alert.alert('Leave request sent', 'The admin will receive a real-time notification.');
    } catch (error) {
      Alert.alert('Unable to submit leave request', getErrorMessage(error));
    } finally {
      setBusy(false);
    }
  };

  const handleReview = async (
    leaveRequestId: number,
    status: Exclude<LeaveRequestStatus, 'pending'>,
  ) => {
    setBusy(true);

    try {
      await reviewLeaveRequest(leaveRequestId, status);
      await loadDashboard();
      Alert.alert('Leave request updated', 'The user will receive a real-time notification.');
    } catch (error) {
      Alert.alert('Unable to update leave request', getErrorMessage(error));
    } finally {
      setBusy(false);
    }
  };

  const handleReadNotification = async (notificationId: string) => {
    try {
      const updatedNotification = await markNotificationRead(notificationId);
      setNotifications((existing) =>
        existing.map((notification) =>
          notification.id === notificationId ? updatedNotification : notification,
        ),
      );
    } catch (error) {
      Alert.alert('Unable to update notification', getErrorMessage(error));
    }
  };

  return {
    authForm,
    authMode,
    booting,
    busy,
    currentUser,
    leaveForm,
    leaveRequests,
    notifications,
    realtimeStatus,
    toastNotification,
    unreadCount,
    clearToast: () => setToastNotification(null),
    fillDemoAccount,
    handleAuthFormChange,
    handleAuthSubmit,
    handleLeaveFormChange,
    handleLeaveSubmit,
    handleLogout,
    handleReadNotification,
    handleReview,
    loadDashboard,
    setAuthMode,
  };
}