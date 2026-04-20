import axios from 'axios';

import { appConfig } from './config';
import type {
  AppNotification,
  AuthPayload,
  AuthResponse,
  LeaveRequest,
  LeaveRequestStatus,
  RegisterPayload,
  User,
} from './types';

export const api = axios.create({
  baseURL: appConfig.apiBaseUrl,
  headers: {
    Accept: 'application/json',
  },
});

export function setApiToken(token: string | null) {
  if (token) {
    api.defaults.headers.common.Authorization = `Bearer ${token}`;
    return;
  }

  delete api.defaults.headers.common.Authorization;
}

export async function login(payload: AuthPayload) {
  const response = await api.post<AuthResponse>('/login', payload);
  return response.data;
}

export async function register(payload: RegisterPayload) {
  const response = await api.post<AuthResponse>('/register', payload);
  return response.data;
}

export async function fetchCurrentUser() {
  const response = await api.get<User>('/me');
  return response.data;
}

export async function logout() {
  await api.post('/logout');
}

export async function fetchLeaveRequests() {
  const response = await api.get<LeaveRequest[]>('/leave-requests');
  return response.data;
}

export async function submitLeaveRequest(payload: {
  start_date: string;
  end_date: string;
  reason: string;
}) {
  const response = await api.post<LeaveRequest>('/leave-requests', payload);
  return response.data;
}

export async function reviewLeaveRequest(leaveRequestId: number, status: Exclude<LeaveRequestStatus, 'pending'>) {
  const response = await api.patch<LeaveRequest>(`/leave-requests/${leaveRequestId}/status`, { status });
  return response.data;
}

export async function fetchNotifications() {
  const response = await api.get<AppNotification[]>('/notifications');
  return response.data;
}

export async function markNotificationRead(notificationId: string) {
  const response = await api.post<AppNotification>(`/notifications/${notificationId}/read`);
  return response.data;
}