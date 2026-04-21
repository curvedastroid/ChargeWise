import { Pressable, Text, StyleSheet, ViewStyle } from 'react-native';
import { colors, radius, spacing } from '../theme';

type Props = {
  label: string;
  selected?: boolean;
  onPress?: () => void;
  style?: ViewStyle;
  dimmed?: boolean;
};

export function PillChip({ label, selected, onPress, style, dimmed }: Props) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.base,
        selected && styles.selected,
        dimmed && styles.dimmed,
        pressed && styles.pressed,
        style,
      ]}
    >
      <Text style={[styles.text, selected && styles.textSelected, dimmed && styles.textDimmed]}>
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    borderRadius: radius.pill,
    backgroundColor: colors.chipBg,
    borderWidth: 1,
    borderColor: colors.chipBorder,
  },
  selected: {
    backgroundColor: 'rgba(24, 95, 165, 0.12)',
    borderColor: colors.primary,
  },
  dimmed: { opacity: 0.45 },
  pressed: { opacity: 0.85 },
  text: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.textSecondary,
  },
  textSelected: { color: colors.primary },
  textDimmed: { color: colors.textMuted },
});
