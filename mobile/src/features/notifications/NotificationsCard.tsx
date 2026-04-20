import { Pressable, Text, View } from 'react-native';

import { styles } from '../../styles/appStyles';
import type { AppNotification } from '../../types';
import { formatTimestamp } from '../../utils/format';

type NotificationsCardProps = {
  notifications: AppNotification[];
  unreadCount: number;
  onRead: (notificationId: string) => void;
};

export function NotificationsCard({ notifications, unreadCount, onRead }: NotificationsCardProps) {
  return (
    <View style={styles.card}>
      <View style={styles.headerRow}>
        <Text style={styles.sectionTitle}>Notifications</Text>
        <Text style={styles.counter}>{unreadCount} unread</Text>
      </View>

      {notifications.length === 0 ? (
        <Text style={styles.sectionText}>No notifications yet.</Text>
      ) : (
        notifications.map((notification) => (
          <Pressable
            key={notification.id}
            onPress={() => onRead(notification.id)}
            style={[styles.notificationCard, !notification.read_at && styles.notificationCardUnread]}
          >
            <Text style={styles.listTitle}>{notification.title}</Text>
            <Text style={styles.sectionText}>{notification.message}</Text>
            <Text style={styles.listMeta}>{formatTimestamp(notification.created_at)}</Text>
          </Pressable>
        ))
      )}
    </View>
  );
}