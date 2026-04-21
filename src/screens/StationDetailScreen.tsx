import { View, Text, StyleSheet, ScrollView, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { MapStackParamList } from '../navigation/types';
import { MapMock } from '../components/MapMock';
import { PrimaryButton } from '../components/PrimaryButton';
import { colors, spacing, radius } from '../theme';
import { Ionicons } from '@expo/vector-icons';

type Nav = NativeStackNavigationProp<MapStackParamList, 'StationDetail'>;

function Tile({ label, value, valueColor }: { label: string; value: string; valueColor?: string }) {
  return (
    <View style={styles.tile}>
      <Text style={styles.tileLabel}>{label}</Text>
      <Text style={[styles.tileValue, valueColor ? { color: valueColor } : undefined]}>{value}</Text>
    </View>
  );
}

function Stall({ label, state }: { label: string; state: 'open' | 'use' }) {
  const open = state === 'open';
  return (
    <View
      style={[
        styles.stall,
        { borderColor: open ? colors.available : colors.limited, backgroundColor: colors.surface },
      ]}
    >
      <Text style={styles.stallLabel}>{label}</Text>
      <Text style={[styles.stallState, { color: open ? colors.available : colors.limited }]}>
        {open ? 'Open' : 'In use'}
      </Text>
    </View>
  );
}

export function StationDetailScreen() {
  const navigation = useNavigation<Nav>();

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <Pressable
          onPress={() => navigation.goBack()}
          style={styles.backRow}
          hitSlop={12}
        >
          <Ionicons name="chevron-back" size={22} color={colors.primary} />
          <Text style={styles.backText}>Back</Text>
        </Pressable>

        <Text style={styles.title}>ChargePoint — King St</Text>
        <View style={styles.miniMap}>
          <MapMock height={160} />
        </View>

        <View style={styles.tiles}>
          <Tile label="Spots open" value="3/4" valueColor={colors.available} />
          <Tile label="Charge time" value="~28 min" />
          <Tile label="Speed" value="50 kW DC" />
        </View>

        <Text style={styles.sectionTitle}>Live spot status</Text>
        <View style={styles.stallGrid}>
          <Stall label="Spot 1" state="open" />
          <Stall label="Spot 2" state="open" />
          <Stall label="Spot 3" state="use" />
          <Stall label="Spot 4" state="open" />
        </View>
        <Text style={styles.updated}>Updated 30 sec ago</Text>
      </ScrollView>
      <View style={styles.footer}>
        <PrimaryButton title="Get directions" onPress={() => navigation.navigate('Arrival')} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  scroll: { paddingHorizontal: spacing.xl, paddingBottom: spacing.lg, gap: spacing.lg },
  backRow: { flexDirection: 'row', alignItems: 'center', gap: 2, alignSelf: 'flex-start' },
  backText: { fontSize: 16, fontWeight: '700', color: colors.primary },
  title: { fontSize: 22, fontWeight: '800', color: colors.text, letterSpacing: -0.2 },
  miniMap: { height: 160 },
  tiles: { flexDirection: 'row', gap: spacing.sm },
  tile: {
    flex: 1,
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.sm,
    gap: 4,
  },
  tileLabel: { fontSize: 11, fontWeight: '700', color: colors.textMuted, textTransform: 'uppercase' },
  tileValue: { fontSize: 15, fontWeight: '800', color: colors.text },
  sectionTitle: { fontSize: 15, fontWeight: '800', color: colors.text },
  stallGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  stall: {
    width: '48%',
    flexGrow: 1,
    borderRadius: radius.md,
    borderWidth: 2,
    padding: spacing.md,
    gap: 4,
  },
  stallLabel: { fontSize: 13, fontWeight: '700', color: colors.textSecondary },
  stallState: { fontSize: 15, fontWeight: '800' },
  updated: { fontSize: 12, color: colors.textMuted },
  footer: {
    paddingHorizontal: spacing.xl,
    paddingBottom: spacing.lg,
    paddingTop: spacing.sm,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    backgroundColor: colors.background,
  },
});
