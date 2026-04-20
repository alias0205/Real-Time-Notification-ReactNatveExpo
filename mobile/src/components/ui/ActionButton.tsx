import { Pressable, Text } from 'react-native';

import { styles } from '../../styles/appStyles';

type ActionButtonProps = {
  label: string;
  onPress: () => void;
  disabled?: boolean;
  compact?: boolean;
  tone?: 'primary' | 'danger' | 'muted';
};

export function ActionButton({
  label,
  onPress,
  disabled,
  compact,
  tone = 'primary',
}: ActionButtonProps) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={[
        styles.button,
        compact && styles.buttonCompact,
        tone === 'danger' && styles.buttonDanger,
        tone === 'muted' && styles.buttonMuted,
        disabled && styles.buttonDisabled,
      ]}
    >
      <Text style={styles.buttonLabel}>{label}</Text>
    </Pressable>
  );
}