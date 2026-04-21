import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { VehicleSetupScreen } from '../screens/onboarding/VehicleSetupScreen';
import { PreferencesScreen } from '../screens/onboarding/PreferencesScreen';
import { FilteredResultsScreen } from '../screens/onboarding/FilteredResultsScreen';
import { MainTabs } from './MainTabs';
import type { RootStackParamList } from './types';
import { colors } from '../theme';

const Stack = createNativeStackNavigator<RootStackParamList>();

const navTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: colors.background,
    card: colors.surface,
    text: colors.text,
    border: colors.border,
    primary: colors.primary,
  },
};

export function RootNavigator() {
  return (
    <NavigationContainer theme={navTheme}>
      <Stack.Navigator
        initialRouteName="OnboardingVehicle"
        screenOptions={{
          headerShown: false,
          animation: 'slide_from_right',
          contentStyle: { backgroundColor: colors.background },
        }}
      >
        <Stack.Screen name="OnboardingVehicle" component={VehicleSetupScreen} />
        <Stack.Screen name="OnboardingPreferences" component={PreferencesScreen} />
        <Stack.Screen name="OnboardingResults" component={FilteredResultsScreen} />
        <Stack.Screen name="Main" component={MainTabs} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
