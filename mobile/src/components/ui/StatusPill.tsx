import { Text, View } from 'react-native';

import { styles } from '../../styles/appStyles';
import type { LeaveRequestStatus, RealtimeStatus } from '../../types';

type StatusPillProps = {
  label: LeaveRequestStatus;
};

export function StatusPill({ label }: StatusPillProps) {
  return (
    <View
      style={[
        styles.pill,
        label === 'approved' && styles.pillApproved,
        label === 'rejected' && styles.pillRejected,
      ]}
    >
      <Text style={styles.pillText}>{label.toUpperCase()}</Text>
    </View>
  );
}

type RealtimeBadgeProps = {
  status: RealtimeStatus;
};

export function RealtimeBadge({ status }: RealtimeBadgeProps) {
  return (
    <View
      style={[
        styles.pill,
        status === 'connected' && styles.pillApproved,
        status === 'failed' && styles.pillRejected,
        status === 'connecting' && styles.pillPending,
      ]}
    >
      <Text style={styles.pillText}>WS {status.toUpperCase()}</Text>
    </View>
  );
}