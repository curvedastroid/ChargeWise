import { View, StyleSheet } from 'react-native';
import { colors, radius } from '../theme';

type Pin = { top: `${number}%`; left: `${number}%`; status: 'available' | 'limited' | 'unavailable' };

type Props = { height?: number };

const PINS: Pin[] = [
  { top: '28%', left: '22%', status: 'available' },
  { top: '42%', left: '55%', status: 'limited' },
  { top: '62%', left: '38%', status: 'unavailable' },
  { top: '48%', left: '78%', status: 'available' },
];

const pinColor = (s: Pin['status']) =>
  s === 'available' ? colors.available : s === 'limited' ? colors.limited : colors.unavailable;

export function MapMock({ height = 220 }: Props) {
  return (
    <View style={[styles.map, { height }]}>
      <View style={styles.grid} />
      {PINS.map((p, i) => (
        <View
          key={i}
          style={[
            styles.pin,
            { top: p.top, left: p.left, backgroundColor: pinColor(p.status) },
          ]}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  map: {
    borderRadius: radius.lg,
    backgroundColor: '#EEF1F4',
    borderWidth: 1,
    borderColor: colors.border,
    overflow: 'hidden',
    position: 'relative',
  },
  grid: {
    ...StyleSheet.absoluteFillObject,
    opacity: 0.35,
    borderWidth: 0,
    backgroundColor: 'transparent',
  },
  pin: {
    position: 'absolute',
    width: 14,
    height: 14,
    borderRadius: 7,
    borderWidth: 2,
    borderColor: colors.surface,
    marginLeft: -7,
    marginTop: -7,
    shadowColor: '#000',
    shadowOpacity: 0.12,
    shadowRadius: 2,
    shadowOffset: { width: 0, height: 1 },
    elevation: 2,
  },
});
