import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { MapHomeScreen } from '../screens/MapHomeScreen';
import { StationDetailScreen } from '../screens/StationDetailScreen';
import { ArrivalConfirmationScreen } from '../screens/ArrivalConfirmationScreen';
import type { MapStackParamList } from './types';
import { colors } from '../theme';

const Stack = createNativeStackNavigator<MapStackParamList>();

export function MapStackNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: colors.background },
      }}
    >
      <Stack.Screen name="MapHome" component={MapHomeScreen} />
      <Stack.Screen name="StationDetail" component={StationDetailScreen} />
      <Stack.Screen name="Arrival" component={ArrivalConfirmationScreen} />
    </Stack.Navigator>
  );
}
