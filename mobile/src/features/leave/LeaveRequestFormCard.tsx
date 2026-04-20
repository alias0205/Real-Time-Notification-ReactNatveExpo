import { Text, View } from 'react-native';

import { ActionButton } from '../../components/ui/ActionButton';
import { Field } from '../../components/ui/Field';
import { styles } from '../../styles/appStyles';
import type { LeaveFormValues } from '../../types';

type LeaveRequestFormCardProps = {
  busy: boolean;
  form: LeaveFormValues;
  onChange: (field: keyof LeaveFormValues, value: string) => void;
  onSubmit: () => void;
};

export function LeaveRequestFormCard({ busy, form, onChange, onSubmit }: LeaveRequestFormCardProps) {
  return (
    <View style={styles.card}>
      <Text style={styles.sectionTitle}>New leave request</Text>
      <Field
        label="Start date"
        value={form.start_date}
        onChangeText={(value) => onChange('start_date', value)}
        placeholder="YYYY-MM-DD"
      />
      <Field
        label="End date"
        value={form.end_date}
        onChangeText={(value) => onChange('end_date', value)}
        placeholder="YYYY-MM-DD"
      />
      <Field
        label="Reason"
        value={form.reason}
        onChangeText={(value) => onChange('reason', value)}
        placeholder="Reason for leave"
        multiline
      />
      <ActionButton label={busy ? 'Submitting...' : 'Send leave request'} onPress={onSubmit} disabled={busy} />
    </View>
  );
}