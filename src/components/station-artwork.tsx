import { SymbolView } from 'expo-symbols';
import { View, type ViewStyle } from 'react-native';

import type { Station } from '@/data/stations';

type StationArtworkProps = {
  station: Station;
  size: number;
  radius?: number;
  style?: ViewStyle;
};

/**
 * Album-style artwork for a station: a diagonal CSS gradient with the station's
 * SF Symbol floating on top. Used everywhere from the mini player to the hero.
 */
export function StationArtwork({ station, size, radius, style }: StationArtworkProps) {
  const borderRadius = radius ?? Math.round(size * 0.22);
  const [from, to] = station.gradient;

  return (
    <View
      // Keep this a stable native view so Link.AppleZoom can match it as the
      // zoom source (RN otherwise flattens single-child views).
      collapsable={false}
      style={[
        {
          width: size,
          height: size,
          borderRadius,
          borderCurve: 'continuous',
          alignItems: 'center',
          justifyContent: 'center',
          overflow: 'hidden',
          experimental_backgroundImage: `linear-gradient(135deg, ${from} 0%, ${to} 100%)`,
          boxShadow: `0 6px 18px ${to}55`,
        },
        style,
      ]}>
      <SymbolView
        name={station.symbol}
        tintColor="rgba(255,255,255,0.92)"
        weight="semibold"
        resizeMode="scaleAspectFit"
        style={{ width: size * 0.42, height: size * 0.42 }}
      />
    </View>
  );
}
