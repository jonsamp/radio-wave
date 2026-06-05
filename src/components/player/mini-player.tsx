import { router } from 'expo-router';
import { NativeTabs } from 'expo-router/unstable-native-tabs';
import { SymbolView } from 'expo-symbols';
import { Pressable, Text, View } from 'react-native';

import { StationArtwork } from '@/components/station-artwork';
import { Accent } from '@/constants/theme';

import { usePlayer } from './player-context';

/**
 * Now-playing bar rendered inside <NativeTabs.BottomAccessory>. The accessory
 * provides its own liquid-glass background on iOS 26, so the content here is
 * transparent. Two instances mount at once (regular + inline) — all state lives
 * in PlayerProvider, never in this component.
 */
export function MiniPlayer() {
  const placement = NativeTabs.BottomAccessory.usePlacement();
  const { station, isPlaying, toggle } = usePlayer();

  const playIcon = isPlaying ? 'pause.fill' : 'play.fill';

  // Compact pill shown when the tab bar is minimized — keep it centered.
  if (placement === 'inline') {
    return (
      <View
        style={{
          flex: 1,
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 8,
        }}>
        <StationArtwork station={station} size={24} radius={6} />
        <Text
          numberOfLines={1}
          style={{ fontSize: 15, fontWeight: '600', color: 'white', maxWidth: 150 }}>
          {station.name}
        </Text>
        <Pressable hitSlop={12} onPress={toggle} style={{ padding: 4 }}>
          <SymbolView name={playIcon} tintColor="white" size={18} weight="semibold" />
        </Pressable>
      </View>
    );
  }

  return (
    <Pressable
      onPress={() => router.push(`/station/${station.id}`)}
      style={{
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        paddingVertical: 8,
        paddingHorizontal: 14,
      }}>
      <StationArtwork station={station} size={40} radius={10} />
      <View style={{ flex: 1, justifyContent: 'center', gap: 2 }}>
        <Text numberOfLines={1} style={{ fontSize: 15, fontWeight: '700', color: 'white' }}>
          {station.nowPlaying.title}
        </Text>
        <Text
          numberOfLines={1}
          style={{ fontSize: 13, fontWeight: '500', color: 'rgba(255,255,255,0.65)' }}>
          {station.nowPlaying.artist} · {station.name}
        </Text>
      </View>
      <Pressable hitSlop={12} onPress={toggle} style={{ padding: 6 }}>
        <SymbolView name={playIcon} tintColor={Accent} size={26} weight="bold" />
      </Pressable>
    </Pressable>
  );
}
