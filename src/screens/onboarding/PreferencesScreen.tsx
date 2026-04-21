import { useState } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';
import type { RootStackParamList } from '../../navigation/types';
import { ProgressSteps } from '../../components/ProgressSteps';
import { PillChip } from '../../components/PillChip';
import { PrimaryButton } from '../../components/PrimaryButton';
import { ReliabilitySlider } from '../../components/ReliabilitySlider';
import { colors, spacing, radius } from '../../theme';

type Nav = NativeStackNavigationProp<RootStackParamList, 'OnboardingPreferences'>;

function ChipRow({
  options,
  selected,
  toggle,
}: {
  options: string[];
  selected: Set<string>;
  toggle: (key: string) => void;
}) {
  return (
    <View style={styles.chipRow}>
      {options.map((opt) => (
        <PillChip
          key={opt}
          label={opt}
          selected={selected.has(opt)}
          onPress={() => toggle(opt)}
        />
      ))}
    </View>
  );
}

export function PreferencesScreen() {
  const navigation = useNavigation<Nav>();
  const [connectors, setConnectors] = useState<Set<string>>(new Set(['CCS']));
  const [speed, setSpeed] = useState<Set<string>>(new Set(['DC Fast']));
  const [availability, setAvailability] = useState<Set<string>>(new Set(['Open now']));

  const toggleInSet = (setter: (updater: (prev: Set<string>) => Set<string>) => void, key: string) => {
    setter((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        <ProgressSteps current={2} />
        <Text style={styles.title}>Narrow your results</Text>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Connector type</Text>
          <ChipRow
            options={['CCS', 'CHAdeMO', 'J1772']}
            selected={connectors}
            toggle={(k) => toggleInSet(setConnectors, k)}
          />
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Charging speed</Text>
          <ChipRow
            options={['Level 2', 'DC Fast', '150 kW+']}
            selected={speed}
            toggle={(k) => toggleInSet(setSpeed, k)}
          />
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Availability</Text>
          <ChipRow
            options={['Open now', 'All stations']}
            selected={availability}
            toggle={(k) => toggleInSet(setAvailability, k)}
          />
        </View>

        <View style={[styles.section, styles.sliderCard]}>
          <ReliabilitySlider valuePercent={70} />
        </View>
      </ScrollView>
      <View style={styles.footer}>
        <PrimaryButton
          title="Show 8 stations →"
          onPress={() => navigation.navigate('OnboardingResults')}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  scroll: {
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.md,
    paddingBottom: spacing.xxl,
    gap: spacing.lg,
  },
  title: {
    fontSize: 26,
    fontWeight: '800',
    color: colors.text,
    letterSpacing: -0.3,
    marginTop: spacing.sm,
  },
  section: { gap: spacing.md },
  sectionTitle: { fontSize: 14, fontWeight: '800', color: colors.text },
  chipRow: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  sliderCard: {
    backgroundColor: colors.surface,
    padding: spacing.lg,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
  },
  footer: {
    paddingHorizontal: spacing.xl,
    paddingBottom: spacing.lg,
    paddingTop: spacing.sm,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    backgroundColor: colors.background,
  },
});
