import { View, Text } from 'react-native';

import { ActionButton } from '../../components/ui/ActionButton';
import { Field } from '../../components/ui/Field';
import { ToggleChip } from '../../components/ui/ToggleChip';
import { styles } from '../../styles/appStyles';
import type { AuthFormValues, AuthMode } from '../../types';

type AuthCardProps = {
  authForm: AuthFormValues;
  authMode: AuthMode;
  busy: boolean;
  onAuthModeChange: (mode: AuthMode) => void;
  onAuthFormChange: (field: keyof AuthFormValues, value: string) => void;
  onFillDemoAccount: (role: 'admin' | 'user') => void;
  onSubmit: () => void;
};

export function AuthCard({
  authForm,
  authMode,
  busy,
  onAuthModeChange,
  onAuthFormChange,
  onFillDemoAccount,
  onSubmit,
}: AuthCardProps) {
  return (
    <View style={styles.card}>
      <Text style={styles.sectionTitle}>Sign in or register</Text>
      <Text style={styles.sectionText}>
        Use the seeded demo accounts or register a new user account.
      </Text>

      <View style={styles.row}>
        <ActionButton label="Use Admin Demo" onPress={() => onFillDemoAccount('admin')} compact />
        <ActionButton label="Use User Demo" onPress={() => onFillDemoAccount('user')} compact />
      </View>

      <View style={styles.toggleRow}>
        <ToggleChip label="Login" active={authMode === 'login'} onPress={() => onAuthModeChange('login')} />
        <ToggleChip label="Register" active={authMode === 'register'} onPress={() => onAuthModeChange('register')} />
      </View>

      {authMode === 'register' ? (
        <Field
          label="Full name"
          value={authForm.name}
          onChangeText={(value) => onAuthFormChange('name', value)}
          placeholder="Jane Doe"
        />
      ) : null}

      <Field
        label="Email"
        value={authForm.email}
        onChangeText={(value) => onAuthFormChange('email', value)}
        placeholder="user@example.com"
        autoCapitalize="none"
        keyboardType="email-address"
      />
      <Field
        label="Password"
        value={authForm.password}
        onChangeText={(value) => onAuthFormChange('password', value)}
        placeholder="password"
        secureTextEntry
      />
      {authMode === 'register' ? (
        <Field
          label="Confirm password"
          value={authForm.password_confirmation}
          onChangeText={(value) => onAuthFormChange('password_confirmation', value)}
          placeholder="password"
          secureTextEntry
        />
      ) : null}

      <ActionButton
        label={busy ? 'Please wait...' : authMode === 'login' ? 'Login' : 'Register'}
        onPress={onSubmit}
        disabled={busy}
      />
    </View>
  );
}