import { Text, View } from 'react-native';

import { ActionButton } from '../../components/ui/ActionButton';
import { StatusPill } from '../../components/ui/StatusPill';
import { styles } from '../../styles/appStyles';
import type { LeaveRequest, LeaveRequestStatus, UserRole } from '../../types';

type LeaveRequestsCardProps = {
  leaveRequests: LeaveRequest[];
  role: UserRole;
  onReview: (leaveRequestId: number, status: Exclude<LeaveRequestStatus, 'pending'>) => void;
};

export function LeaveRequestsCard({ leaveRequests, role, onReview }: LeaveRequestsCardProps) {
  return (
    <View style={styles.card}>
      <Text style={styles.sectionTitle}>
        {role === 'admin' ? 'Review leave requests' : 'My leave requests'}
      </Text>

      {leaveRequests.length === 0 ? (
        <Text style={styles.sectionText}>No leave requests yet.</Text>
      ) : (
        leaveRequests.map((leaveRequest) => (
          <View key={leaveRequest.id} style={styles.listCard}>
            <View style={styles.badgeRow}>
              <StatusPill label={leaveRequest.status} />
              <Text style={styles.listMeta}>
                {leaveRequest.start_date} to {leaveRequest.end_date}
              </Text>
            </View>
            <Text style={styles.listTitle}>{leaveRequest.user?.name ?? 'My request'}</Text>
            <Text style={styles.sectionText}>{leaveRequest.reason}</Text>
            {leaveRequest.decision_note ? (
              <Text style={styles.listMeta}>Decision note: {leaveRequest.decision_note}</Text>
            ) : null}
            {role === 'admin' && leaveRequest.status === 'pending' ? (
              <View style={styles.row}>
                <ActionButton label="Approve" onPress={() => onReview(leaveRequest.id, 'approved')} compact />
                <ActionButton
                  label="Reject"
                  onPress={() => onReview(leaveRequest.id, 'rejected')}
                  compact
                  tone="danger"
                />
              </View>
            ) : null}
          </View>
        ))
      )}
    </View>
  );
}