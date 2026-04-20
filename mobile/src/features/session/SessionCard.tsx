import { Text, View } from 'react-native';

import { ActionButton } from '../../components/ui/ActionButton';
import { RealtimeBadge } from '../../components/ui/StatusPill';
import { styles } from '../../styles/appStyles';
import type { RealtimeStatus, User } from '../../types';

type SessionCardProps = {
  currentUser: User;
  realtimeStatus: RealtimeStatus;
  onRefresh: () => void;
  onLogout: () => void;
};

export function SessionCard({ currentUser, realtimeStatus, onRefresh, onLogout }: SessionCardProps) {
  return (
    <View style={styles.card}>
      <View style={styles.headerRow}>
        <View>
          <Text style={styles.sectionTitle}>{currentUser.name}</Text>
          <Text style={styles.sectionText}>
            {currentUser.role.toUpperCase()} • {currentUser.email}
          </Text>
        </View>
      </View>
      <View>
        <RealtimeBadge status={realtimeStatus} />
        <View style={styles.row}>
          <ActionButton label="Refresh" onPress={onRefresh} compact />
          <ActionButton label="Logout" onPress={onLogout} compact tone="muted" />
        </View>
      </View>
    </View>
  );
}