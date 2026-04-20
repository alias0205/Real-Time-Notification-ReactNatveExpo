import { Pressable, Text, View } from 'react-native';

import { styles } from '../../styles/appStyles';
import type { AppNotification } from '../../types';

type NotificationToastProps = {
  notification: AppNotification;
  onDismiss: () => void;
};

export function NotificationToast({ notification, onDismiss }: NotificationToastProps) {
  return (
    <Pressable onPress={onDismiss} style={styles.toastWrap}>
      <View style={styles.toastCard}>
        <Text style={styles.toastKicker}>Realtime alert</Text>
        <Text style={styles.toastTitle}>{notification.title}</Text>
        <Text style={styles.toastText}>{notification.message}</Text>
      </View>
    </Pressable>
  );
}