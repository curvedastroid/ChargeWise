import { View, Text, StyleSheet } from 'react-native';
import { colors, radius, spacing } from '../theme';

type Props = { valuePercent: number };

/** Static display for “min reliability” — no heavy deps; reads as slider at 70%. */
export function ReliabilitySlider({ valuePercent }: Props) {
  return (
    <View style={styles.wrap}>
      <View style={styles.header}>
        <Text style={styles.title}>Min. reliability score</Text>
        <Text style={styles.badge}>{valuePercent}%+</Text>
      </View>
      <View style={styles.track}>
        <View style={[styles.fill, { width: `${valuePercent}%` }]} />
        <View style={[styles.knob, { left: `${valuePercent}%` }]} />
      </View>
      <View style={styles.ticks}>
        <Text style={styles.tick}>0</Text>
        <Text style={styles.tick}>50</Text>
        <Text style={styles.tick}>100</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: spacing.sm },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  title: { fontSize: 14, fontWeight: '700', color: colors.text },
  badge: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.primary,
    backgroundColor: 'rgba(24, 95, 165, 0.1)',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: radius.pill,
  },
  track: {
    height: 8,
    borderRadius: radius.pill,
    backgroundColor: colors.chipBg,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: 'hidden',
    position: 'relative',
  },
  fill: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    backgroundColor: colors.primary,
    borderRadius: radius.pill,
  },
  knob: {
    position: 'absolute',
    top: -4,
    marginLeft: -10,
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: colors.surface,
    borderWidth: 2,
    borderColor: colors.primary,
  },
  ticks: { flexDirection: 'row', justifyContent: 'space-between' },
  tick: { fontSize: 11, color: colors.textMuted },
});
