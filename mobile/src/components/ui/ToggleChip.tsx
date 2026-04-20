import { Pressable, Text } from 'react-native';

import { styles } from '../../styles/appStyles';

type ToggleChipProps = {
  label: string;
  active: boolean;
  onPress: () => void;
};

export function ToggleChip({ label, active, onPress }: ToggleChipProps) {
  return (
    <Pressable onPress={onPress} style={[styles.toggleChip, active && styles.toggleChipActive]}>
      <Text style={[styles.toggleChipText, active && styles.toggleChipTextActive]}>{label}</Text>
    </Pressable>
  );
}