import { View, Text, StyleSheet, ScrollView, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import type { MapStackParamList } from '../navigation/types';
import { PrimaryButton } from '../components/PrimaryButton';
import { colors, spacing, radius } from '../theme';

type Nav = NativeStackNavigationProp<MapStackParamList, 'Arrival'>;

export function ArrivalConfirmationScreen() {
  const navigation = useNavigation<Nav>();

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <Pressable onPress={() => navigation.goBack()} style={styles.backRow} hitSlop={12}>
          <Ionicons name="chevron-back" size={22} color={colors.primary} />
          <Text style={styles.backText}>Back</Text>
        </Pressable>
        <View style={styles.banner}>
          <Text style={styles.bannerText}>
            Spot 1 is available — Pull up and connect to start
          </Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Session estimate</Text>
          <View style={styles.row}>
            <Text style={styles.muted}>Battery</Text>
            <Text style={styles.strong}>35% → 80%</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.muted}>Est. time</Text>
            <Text style={styles.strong}>~28 min</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.muted}>Est. cost</Text>
            <Text style={styles.strong}>$6.40</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>While you wait nearby</Text>
        <View style={styles.amenity}>
          <Text style={styles.amenityLabel}>Coffee</Text>
          <View style={styles.bar} />
        </View>
        <View style={styles.amenity}>
          <Text style={styles.amenityLabel}>Washroom</Text>
          <View style={styles.bar} />
        </View>
      </ScrollView>
      <View style={styles.footer}>
        <PrimaryButton title="Begin session" onPress={() => {}} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  scroll: { paddingHorizontal: spacing.xl, paddingTop: spacing.lg, paddingBottom: spacing.lg, gap: spacing.lg },
  backRow: { flexDirection: 'row', alignItems: 'center', gap: 2, alignSelf: 'flex-start' },
  backText: { fontSize: 16, fontWeight: '700', color: colors.primary },
  banner: {
    backgroundColor: 'rgba(29, 158, 117, 0.12)',
    borderWidth: 1,
    borderColor: colors.available,
    borderRadius: radius.lg,
    padding: spacing.lg,
  },
  bannerText: { fontSize: 15, fontWeight: '800', color: colors.available, lineHeight: 22 },
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.lg,
    gap: spacing.md,
  },
  cardTitle: { fontSize: 16, fontWeight: '800', color: colors.text, marginBottom: spacing.xs },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  muted: { fontSize: 14, color: colors.textSecondary, fontWeight: '600' },
  strong: { fontSize: 15, fontWeight: '800', color: colors.text },
  sectionTitle: { fontSize: 15, fontWeight: '800', color: colors.text },
  amenity: { gap: spacing.sm },
  amenityLabel: { fontSize: 13, fontWeight: '700', color: colors.textSecondary },
  bar: {
    height: 10,
    borderRadius: radius.pill,
    backgroundColor: colors.chipBg,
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
