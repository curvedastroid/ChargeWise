import { View, Text, StyleSheet } from 'react-native';
import { useRoute, RouteProp } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { MainTabParamList } from '../navigation/types';
import { colors, spacing, radius } from '../theme';

const COPY: Record<keyof MainTabParamList, { title: string; subtitle: string }> = {
  MapTab: { title: 'Map', subtitle: '' },
  MyVehicle: {
    title: 'My Vehicle',
    subtitle: 'Vehicle profile and saved filters.',
  },
  History: { title: 'History', subtitle: 'Past sessions appear here.' },
  Settings: { title: 'Settings', subtitle: 'App preferences.' },
};

export function PlaceholderTabScreen() {
  const route = useRoute<RouteProp<MainTabParamList, keyof MainTabParamList>>();
  const { title, subtitle } = COPY[route.name];

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.inner}>
        <Text style={styles.title}>{title}</Text>
        {!!subtitle && <Text style={styles.sub}>{subtitle}</Text>}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  inner: {
    flex: 1,
    padding: spacing.xl,
    backgroundColor: colors.surface,
    margin: spacing.lg,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
  },
  title: { fontSize: 22, fontWeight: '800', color: colors.text },
  sub: { marginTop: spacing.sm, fontSize: 14, color: colors.textSecondary, lineHeight: 20 },
});
