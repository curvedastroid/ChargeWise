import { View, Text, StyleSheet, ScrollView, TextInput, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import type { MapStackParamList } from '../navigation/types';
import { MapMock } from '../components/MapMock';
import { PillChip } from '../components/PillChip';
import { colors, spacing, radius } from '../theme';

type Nav = NativeStackNavigationProp<MapStackParamList, 'MapHome'>;

type Row = {
  name: string;
  status: 'available' | 'limited' | 'unavailable';
  detail: string;
  power: string;
  distance: string;
};

const ROWS: Row[] = [
  {
    name: 'ChargePoint — King St',
    status: 'available',
    detail: '3 of 4 spots open',
    power: 'DC 50 kW',
    distance: '0.4 km',
  },
  {
    name: 'Tesla SC — Bay St',
    status: 'limited',
    detail: '1 of 6 open',
    power: 'DC 150 kW',
    distance: '0.8 km',
  },
  {
    name: 'Electrify — Union',
    status: 'unavailable',
    detail: 'Full · est. wait 12 min',
    power: '',
    distance: '1.2 km',
  },
];

const dotColor = (s: Row['status']) =>
  s === 'available' ? colors.available : s === 'limited' ? colors.limited : colors.unavailable;

export function MapHomeScreen() {
  const navigation = useNavigation<Nav>();

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
        <Text style={styles.brand}>ChargeWise</Text>
        <View style={styles.search}>
          <Ionicons name="search" size={18} color={colors.textMuted} />
          <TextInput
            placeholder="Search area or address"
            placeholderTextColor={colors.textMuted}
            style={styles.searchInput}
            defaultValue="King St W, Toronto"
          />
        </View>

        <MapMock />

        <View style={styles.chips}>
          <PillChip label="Open now" selected />
          <PillChip label="CCS" selected />
          <PillChip label="< 1 km" selected={false} />
        </View>

        <Text style={styles.listHeading}>Nearby</Text>
        {ROWS.map((row) => (
          <Pressable
            key={row.name}
            style={({ pressed }) => [styles.rowCard, pressed && { opacity: 0.92 }]}
            onPress={() => navigation.navigate('StationDetail')}
          >
            <View style={[styles.dot, { backgroundColor: dotColor(row.status) }]} />
            <View style={styles.rowBody}>
              <Text style={styles.rowTitle}>{row.name}</Text>
              <Text style={styles.rowMeta}>
                {row.detail}
                {row.power ? ` · ${row.power}` : ''}
              </Text>
            </View>
            <Text style={styles.rowDist}>{row.distance}</Text>
          </Pressable>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  scroll: {
    paddingHorizontal: spacing.xl,
    paddingBottom: 100,
    gap: spacing.md,
  },
  brand: {
    fontSize: 13,
    fontWeight: '800',
    color: colors.primary,
    letterSpacing: 0.6,
    textTransform: 'uppercase',
    marginTop: spacing.sm,
  },
  search: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: spacing.md,
    paddingVertical: 10,
  },
  searchInput: { flex: 1, fontSize: 15, color: colors.text, paddingVertical: 2 },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  listHeading: { fontSize: 14, fontWeight: '800', color: colors.text, marginTop: spacing.sm },
  rowCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.lg,
  },
  dot: { width: 10, height: 10, borderRadius: 5 },
  rowBody: { flex: 1, gap: 4 },
  rowTitle: { fontSize: 15, fontWeight: '800', color: colors.text },
  rowMeta: { fontSize: 13, fontWeight: '600', color: colors.textSecondary },
  rowDist: { fontSize: 13, fontWeight: '700', color: colors.textMuted },
});
