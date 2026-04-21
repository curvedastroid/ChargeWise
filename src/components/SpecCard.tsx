import { View, Text, StyleSheet } from 'react-native';
import { colors, radius, spacing } from '../theme';

type Row = { label: string; value: string };

const ROWS: Row[] = [
  { label: 'Connector type', value: 'CCS' },
  { label: 'Max charging speed', value: '250 kW' },
  { label: 'Range', value: '533 km' },
  { label: 'Battery', value: '82 kWh' },
];

export function SpecCard() {
  return (
    <View style={styles.card}>
      {ROWS.map((r) => (
        <View key={r.label} style={styles.row}>
          <Text style={styles.label}>{r.label}</Text>
          <Text style={styles.value}>{r.value}</Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.lg,
    gap: spacing.md,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  label: { fontSize: 13, color: colors.textSecondary },
  value: { fontSize: 14, fontWeight: '700', color: colors.text },
});
