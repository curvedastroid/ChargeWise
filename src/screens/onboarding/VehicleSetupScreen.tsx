import { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';
import type { RootStackParamList } from '../../navigation/types';
import { ProgressSteps } from '../../components/ProgressSteps';
import { SpecCard } from '../../components/SpecCard';
import { PrimaryButton } from '../../components/PrimaryButton';
import { colors, spacing, radius } from '../../theme';

type Nav = NativeStackNavigationProp<RootStackParamList, 'OnboardingVehicle'>;

export function VehicleSetupScreen() {
  const navigation = useNavigation<Nav>();
  const [brand, setBrand] = useState('Tesla');
  const [model, setModel] = useState('Model Y 2023');

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.scroll}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <ProgressSteps current={1} />
          <Text style={styles.title}>Your vehicle</Text>
          <Text style={styles.subtitle}>
            We use this to only show stations your car can use
          </Text>

          <View style={styles.field}>
            <Text style={styles.label}>Brand</Text>
            <TextInput
              value={brand}
              onChangeText={setBrand}
              placeholder="e.g. Tesla"
              placeholderTextColor={colors.textMuted}
              style={styles.input}
            />
          </View>
          <View style={styles.field}>
            <Text style={styles.label}>Model</Text>
            <TextInput
              value={model}
              onChangeText={setModel}
              placeholder="e.g. Model Y 2023"
              placeholderTextColor={colors.textMuted}
              style={styles.input}
            />
          </View>

          <Text style={styles.sectionLabel}>Auto-populated specs</Text>
          <SpecCard />
        </ScrollView>
        <View style={styles.footer}>
          <PrimaryButton
            title="Confirm vehicle →"
            onPress={() => navigation.navigate('OnboardingPreferences')}
          />
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  flex: { flex: 1 },
  scroll: {
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.md,
    paddingBottom: spacing.lg,
    gap: spacing.lg,
  },
  title: {
    fontSize: 26,
    fontWeight: '800',
    color: colors.text,
    letterSpacing: -0.3,
    marginTop: spacing.sm,
  },
  subtitle: { fontSize: 15, color: colors.textSecondary, lineHeight: 22 },
  field: { gap: spacing.sm },
  label: { fontSize: 13, fontWeight: '600', color: colors.textSecondary },
  input: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    fontSize: 16,
    color: colors.text,
  },
  sectionLabel: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.textSecondary,
    marginTop: spacing.sm,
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
