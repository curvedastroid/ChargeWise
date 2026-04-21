import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { CommonActions, useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../../navigation/types';
import { ProgressSteps } from '../../components/ProgressSteps';
import { PrimaryButton } from '../../components/PrimaryButton';
import { colors, spacing, radius } from '../../theme';

type Nav = NativeStackNavigationProp<RootStackParamList, 'OnboardingResults'>;

function StationRow({
  name,
  meta,
  highlight,
  dimmed,
}: {
  name: string;
  meta: string[];
  highlight?: boolean;
  dimmed?: boolean;
}) {
  return (
    <View style={[styles.card, highlight && styles.cardHighlight, dimmed && styles.cardDimmed]}>
      <Text style={[styles.cardTitle, dimmed && styles.textDimmed]}>{name}</Text>
      {!dimmed ? (
        <View style={styles.metaCol}>
          {meta.map((line) => (
            <Text key={line} style={styles.metaLine}>
              {line}
            </Text>
          ))}
        </View>
      ) : (
        <Text style={styles.busy}>busy</Text>
      )}
    </View>
  );
}

export function FilteredResultsScreen() {
  const navigation = useNavigation<Nav>();

  const goMain = () => {
    navigation.dispatch(
      CommonActions.reset({
        index: 0,
        routes: [{ name: 'Main' }],
      })
    );
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        <ProgressSteps current={3} />
        <Text style={styles.title}>Compatible stations</Text>
        <Text style={styles.subtitle}>CCS · DC fast · Open now</Text>

        <StationRow
          highlight
          name="Electrify — Bloor St"
          meta={[
            '0.3 km',
            'CCS · 150 kW',
            '2 open spots',
            '~22 min',
            '91% reliable',
          ]}
        />
        <StationRow
          name="ChargePoint — Yonge"
          meta={[
            '0.7 km',
            'CCS · 50 kW',
            '4 open spots',
            '~41 min',
            '85% reliable',
          ]}
        />
        <StationRow name="Shell — College" meta={['1.1 km']} dimmed />

        <Text style={styles.note}>14 incompatible stations not shown</Text>
      </ScrollView>
      <View style={styles.footer}>
        <PrimaryButton title="Go to Electrify — Bloor" onPress={goMain} />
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
    gap: spacing.md,
  },
  title: {
    fontSize: 26,
    fontWeight: '800',
    color: colors.text,
    letterSpacing: -0.3,
    marginTop: spacing.sm,
  },
  subtitle: { fontSize: 15, color: colors.textSecondary, lineHeight: 22 },
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.lg,
    gap: spacing.sm,
  },
  cardHighlight: {
    borderColor: colors.primary,
    borderWidth: 2,
    backgroundColor: 'rgba(24, 95, 165, 0.04)',
  },
  cardDimmed: { opacity: 0.55 },
  cardTitle: { fontSize: 16, fontWeight: '800', color: colors.text },
  textDimmed: { color: colors.textSecondary },
  metaCol: { gap: 4 },
  metaLine: { fontSize: 14, color: colors.textSecondary, fontWeight: '600' },
  busy: { fontSize: 14, fontWeight: '700', color: colors.limited },
  note: {
    fontSize: 12,
    color: colors.textMuted,
    marginTop: spacing.sm,
    textAlign: 'center',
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
