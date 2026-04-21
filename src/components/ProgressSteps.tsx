import { View, Text, StyleSheet } from 'react-native';
import { colors, radius, spacing } from '../theme';

type Props = { current: 1 | 2 | 3 };

export function ProgressSteps({ current }: Props) {
  return (
    <View style={styles.wrap}>
      <Text style={styles.label}>Step {current} of 3</Text>
      <View style={styles.barRow}>
        {[1, 2, 3].map((step) => (
          <View
            key={step}
            style={[
              styles.segment,
              step <= current ? styles.segmentActive : styles.segmentInactive,
            ]}
          />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: spacing.sm },
  label: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.textSecondary,
    letterSpacing: 0.2,
  },
  barRow: { flexDirection: 'row', gap: spacing.sm },
  segment: {
    flex: 1,
    height: 4,
    borderRadius: radius.pill,
  },
  segmentActive: { backgroundColor: colors.primary },
  segmentInactive: { backgroundColor: colors.border },
});
