import { GlassView } from 'expo-glass-effect';
import { Link } from 'expo-router';
import { SymbolView } from 'expo-symbols';
import { Pressable, Text, View } from 'react-native';

import { StationArtwork } from '@/components/station-artwork';
import { usePlayer } from '@/components/player/player-context';
import { Accent } from '@/constants/theme';
import { formatCount, type Station } from '@/data/stations';

function LiveDot() {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 5 }}>
      <View style={{ width: 7, height: 7, borderRadius: 4, backgroundColor: Accent }} />
      <Text style={{ fontSize: 11, fontWeight: '800', letterSpacing: 0.6, color: Accent }}>
        LIVE
      </Text>
    </View>
  );
}

/**
 * Long-press context menu shared by the cards. A plain render function (NOT a
 * component) so the returned element's type is `Link.Menu` — `Link` detects its
 * children by element type, which a wrapper component would hide.
 */
function stationMenu(onPlay: () => void) {
  return (
    <Link.Menu>
      <Link.MenuAction title="Play Station" icon="play.fill" onPress={onPlay} />
      <Link.MenuAction title="Add to Favorites" icon="heart" onPress={() => {}} />
      <Link.MenuAction title="Share" icon="square.and.arrow.up" onPress={() => {}} />
    </Link.Menu>
  );
}

/**
 * A grid cell (Apple Music style): a large square artwork with the station data
 * stacked below it. Sized by the parent so it tiles into a responsive grid.
 */
export function StationGridTile({ station, size }: { station: Station; size: number }) {
  const { play } = usePlayer();

  return (
    <Link href={`/station/${station.id}`} asChild>
      <Link.Trigger>
        <Pressable style={({ pressed }) => ({ width: size, gap: 9, opacity: pressed ? 0.7 : 1 })}>
          <Link.AppleZoom>
            <StationArtwork station={station} size={size} radius={18} />
          </Link.AppleZoom>
          <View style={{ gap: 3 }}>
            <Text numberOfLines={1} style={{ color: 'white', fontSize: 16, fontWeight: '700' }}>
              {station.name}
            </Text>
            <Text
              numberOfLines={1}
              style={{ color: 'rgba(235,235,245,0.55)', fontSize: 13, fontWeight: '500' }}>
              {station.frequency} · {station.genre}
            </Text>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 1 }}>
              {station.isLive ? (
                <LiveDot />
              ) : (
                <Text style={{ fontSize: 11, fontWeight: '700', color: 'rgba(235,235,245,0.4)' }}>
                  REPLAY
                </Text>
              )}
              <Text style={{ fontSize: 12, color: 'rgba(235,235,245,0.5)' }}>
                {formatCount(station.listeners)}
              </Text>
            </View>
          </View>
        </Pressable>
      </Link.Trigger>
      <Link.Preview />
      {stationMenu(() => play(station))}
    </Link>
  );
}

/** A list row. The artwork zooms into the detail screen via Link.AppleZoom. */
export function StationCard({ station }: { station: Station }) {
  const { play } = usePlayer();

  return (
    <Link href={`/station/${station.id}`} asChild>
      <Link.Trigger>
        <Pressable
          style={({ pressed }) => ({
            flexDirection: 'row',
            alignItems: 'center',
            gap: 14,
            paddingVertical: 8,
            opacity: pressed ? 0.6 : 1,
          })}>
          <Link.AppleZoom>
            <StationArtwork station={station} size={62} />
          </Link.AppleZoom>
          <View style={{ flex: 1, gap: 3 }}>
            <Text style={{ fontSize: 17, fontWeight: '700', color: 'white' }} numberOfLines={1}>
              {station.name}
            </Text>
            <Text
              style={{ fontSize: 13, fontWeight: '500', color: 'rgba(235,235,245,0.6)' }}
              numberOfLines={1}>
              {station.frequency} · {station.genre}
            </Text>
            <Text style={{ fontSize: 13, color: 'rgba(235,235,245,0.45)' }} numberOfLines={1}>
              ♪ {station.nowPlaying.title} — {station.nowPlaying.artist}
            </Text>
          </View>
          <View style={{ alignItems: 'flex-end', gap: 6 }}>
            {station.isLive ? (
              <LiveDot />
            ) : (
              <Text style={{ fontSize: 11, fontWeight: '700', color: 'rgba(235,235,245,0.4)' }}>
                REPLAY
              </Text>
            )}
            <Text style={{ fontSize: 12, color: 'rgba(235,235,245,0.5)' }}>
              {formatCount(station.listeners)}
            </Text>
          </View>
        </Pressable>
      </Link.Trigger>
      <Link.Preview />
      {stationMenu(() => play(station))}
    </Link>
  );
}

/** The hero at the top of the Stations tab — the whole card zooms on tap. */
export function FeaturedCard({ station }: { station: Station }) {
  const { play } = usePlayer();
  const [from, to] = station.gradient;

  return (
    <Link href={`/station/${station.id}`} asChild>
      <Link.Trigger withAppleZoom>
        <Pressable collapsable={false} style={({ pressed }) => ({ opacity: pressed ? 0.9 : 1 })}>
          <View
            collapsable={false}
            style={{
              height: 220,
              borderRadius: 26,
              borderCurve: 'continuous',
              overflow: 'hidden',
              justifyContent: 'space-between',
              padding: 18,
              experimental_backgroundImage: `linear-gradient(145deg, ${from} 0%, ${to} 100%)`,
            }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                gap: 6,
                backgroundColor: 'rgba(0,0,0,0.25)',
                paddingHorizontal: 10,
                paddingVertical: 5,
                borderRadius: 20,
              }}>
              <View style={{ width: 7, height: 7, borderRadius: 4, backgroundColor: 'white' }} />
              <Text style={{ fontSize: 11, fontWeight: '800', letterSpacing: 0.8, color: 'white' }}>
                {station.isLive ? 'LIVE NOW' : 'FEATURED'}
              </Text>
            </View>
            <Text style={{ fontSize: 13, fontWeight: '700', color: 'rgba(255,255,255,0.85)' }}>
              {station.frequency}
            </Text>
          </View>

          <View style={{ flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between' }}>
            <View style={{ flex: 1, gap: 2 }}>
              <Text style={{ fontSize: 28, fontWeight: '800', color: 'white' }} numberOfLines={1}>
                {station.name}
              </Text>
              <Text
                style={{ fontSize: 14, fontWeight: '600', color: 'rgba(255,255,255,0.85)' }}
                numberOfLines={1}>
                {station.nowPlaying.title} — {station.nowPlaying.artist}
              </Text>
            </View>
            <GlassView isInteractive glassEffectStyle="clear" style={{ borderRadius: 30 }}>
              <Pressable
                onPress={() => play(station)}
                hitSlop={8}
                style={{
                  width: 56,
                  height: 56,
                  alignItems: 'center',
                  justifyContent: 'center',
                }}>
                <SymbolView name="play.fill" tintColor="white" size={26} weight="bold" />
              </Pressable>
            </GlassView>
          </View>
          </View>
        </Pressable>
      </Link.Trigger>
      {stationMenu(() => play(station))}
    </Link>
  );
}
