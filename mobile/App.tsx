import 'react-native-url-polyfill/auto';

import { StatusBar } from 'expo-status-bar';
import { SafeAreaView, ScrollView, Text, View } from 'react-native';

import { LoadingState } from './src/components/ui/LoadingState';
import { NotificationToast } from './src/components/ui/NotificationToast';
import { AuthCard } from './src/features/auth/AuthCard';
import { LeaveRequestFormCard } from './src/features/leave/LeaveRequestFormCard';
import { LeaveRequestsCard } from './src/features/leave/LeaveRequestsCard';
import { NotificationsCard } from './src/features/notifications/NotificationsCard';
import { SessionCard } from './src/features/session/SessionCard';
import { useMobileAppController } from './src/hooks/useMobileAppController';
import { styles } from './src/styles/appStyles';

export default function App() {
  const {
    authForm,
    authMode,
    booting,
    busy,
    clearToast,
    currentUser,
    fillDemoAccount,
    handleAuthFormChange,
    handleAuthSubmit,
    handleLeaveFormChange,
    handleLeaveSubmit,
    handleLogout,
    handleReadNotification,
    handleReview,
    leaveForm,
    leaveRequests,
    loadDashboard,
    notifications,
    realtimeStatus,
    setAuthMode,
    toastNotification,
    unreadCount,
  } = useMobileAppController();

  if (booting) {
    return (
      <SafeAreaView style={styles.screen}>
        <LoadingState />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.screen}>
      <StatusBar style="dark" />
      {toastNotification ? (
        <NotificationToast
          notification={toastNotification}
          onDismiss={clearToast}
        />
      ) : null}
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.heroCard}>
          <Text style={styles.kicker}>Laravel + React Native + MySQL</Text>
          <Text style={styles.heroTitle}>Real-time leave notifications</Text>
          <Text style={styles.heroText}>
            Users submit leave requests, admins get notified instantly, and users receive approval or rejection updates in the same feed.
          </Text>
        </View>

        {!currentUser ? (
          <AuthCard
            authForm={authForm}
            authMode={authMode}
            busy={busy}
            onAuthModeChange={setAuthMode}
            onAuthFormChange={handleAuthFormChange}
            onFillDemoAccount={fillDemoAccount}
            onSubmit={handleAuthSubmit}
          />
        ) : (
          <>
            <SessionCard
              currentUser={currentUser}
              realtimeStatus={realtimeStatus}
              onRefresh={() => void loadDashboard()}
              onLogout={() => void handleLogout()}
            />

            {currentUser.role === 'user' ? (
              <LeaveRequestFormCard
                busy={busy}
                form={leaveForm}
                onChange={handleLeaveFormChange}
                onSubmit={handleLeaveSubmit}
              />
            ) : null}

            <LeaveRequestsCard
              leaveRequests={leaveRequests}
              role={currentUser.role}
              onReview={(leaveRequestId, status) => void handleReview(leaveRequestId, status)}
            />

            <NotificationsCard
              notifications={notifications}
              unreadCount={unreadCount}
              onRead={(notificationId) => void handleReadNotification(notificationId)}
            />
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}
