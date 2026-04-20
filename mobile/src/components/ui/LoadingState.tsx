import { ActivityIndicator, Text, View } from 'react-native';

import { styles } from '../../styles/appStyles';

export function LoadingState() {
  return (
    <View style={styles.centeredState}>
      <ActivityIndicator size="large" color="#8d5b4c" />
      <Text style={styles.stateTitle}>Loading workspace</Text>
      <Text style={styles.stateText}>Restoring your session and notification feed.</Text>
    </View>
  );
}