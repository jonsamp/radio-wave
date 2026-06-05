import { Link, Stack, useLocalSearchParams } from 'expo-router';
import { SymbolView } from 'expo-symbols';
import { Pressable, ScrollView, Text, View } from 'react-native';

import { usePlayer } from '@/components/player/player-context';
import { Accent } from '@/constants/theme';
import { formatCount, getStation, type Track } from '@/data/stations';

function Stat({ icon, label, value }: { icon: Parameters<typeof SymbolView>[0]['name']; label: string; value: string }) {
  return (
    <View style={{ flex: 1, alignItems: 'center', gap: 4 }}>
      <SymbolView name={icon} tintColor="rgba(235,235,245,0.7)" size={18} />
      <Text style={{ color: 'white', fontSize: 15, fontWeight: '700' }}>{value}</Text>
      <Text style={{ color: 'rgba(235,235,245,0.5)', fontSize: 11, fontWeight: '600' }}>{label}</Text>
    </View>
  );
}

function TrackRow({ track, index }: { track: Track; index: number }) {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 14, paddingVertical: 10 }}>
      <Text style={{ width: 18, color: 'rgba(235,235,245,0.4)', fontSize: 15, fontWeight: '600' }}>
        {index}
      </Text>
      <View style={{ flex: 1, gap: 2 }}>
        <Text numberOfLines={1} style={{ color: 'white', fontSize: 15, fontWeight: '600' }}>
          {track.title}
        </Text>
        <Text numberOfLines={1} style={{ color: 'rgba(235,235,245,0.5)', fontSize: 13 }}>
          {track.artist}
        </Text>
      </View>
      <SymbolView name="ellipsis" tintColor="rgba(235,235,245,0.5)" size={18} />
    </View>
  );
}

export default function StationDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const station = getStation(id);
  const { station: current, isPlaying, play, toggle } = usePlayer();

  if (!station) {
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <Stack.Screen options={{ title: 'Not found' }} />
        <Text style={{ color: 'white' }}>That station drifted off the dial.</Text>
      </View>
    );
  }

  const isCurrent = current.id === station.id;
  const playing = isCurrent && isPlaying;
  const [from, to] = station.gradient;

  const onPlayToggle = () => (isCurrent ? toggle() : play(station));

  return (
    <>
      <Stack.Screen options={{ title: station.name }} />

      <ScrollView
        contentInsetAdjustmentBehavior="automatic"
        contentContainerStyle={{ paddingBottom: 40 }}>
        {/*
          The zoom from the list lands precisely on this banner. Keep the zoom
          target SIMPLE (gradient + symbol) — its native alignment-rect detector
          doesn't lay out complex overlaid content, so the title sits below.
        */}
        <Link.AppleZoomTarget>
          <View
            collapsable={false}
            style={{
              height: 300,
              alignItems: 'center',
              justifyContent: 'center',
              experimental_backgroundImage: `linear-gradient(160deg, ${from} 0%, ${to} 100%)`,
            }}>
            <SymbolView
              name={station.symbol}
              tintColor="rgba(255,255,255,0.9)"
              weight="semibold"
              size={104}
            />
          </View>
        </Link.AppleZoomTarget>

        <View style={{ paddingHorizontal: 16, gap: 22, paddingTop: 20 }}>
          <View style={{ gap: 6 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
              {station.isLive && (
                <View
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    gap: 5,
                    backgroundColor: Accent,
                    paddingHorizontal: 9,
                    paddingVertical: 4,
                    borderRadius: 14,
                  }}>
                  <View style={{ width: 6, height: 6, borderRadius: 3, backgroundColor: 'white' }} />
                  <Text style={{ color: 'white', fontSize: 11, fontWeight: '800', letterSpacing: 0.5 }}>
                    LIVE
                  </Text>
                </View>
              )}
              <Text style={{ color: 'rgba(235,235,245,0.6)', fontSize: 13, fontWeight: '700' }}>
                {station.frequency} · {station.genre}
              </Text>
            </View>
            <Text style={{ color: 'white', fontSize: 32, fontWeight: '800' }}>{station.name}</Text>
            <Text style={{ color: 'rgba(235,235,245,0.7)', fontSize: 15, fontWeight: '500' }}>
              {station.tagline}
            </Text>
          </View>

          <Pressable
            onPress={onPlayToggle}
            style={({ pressed }) => ({
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 10,
              backgroundColor: Accent,
              paddingVertical: 15,
              borderRadius: 16,
              borderCurve: 'continuous',
              opacity: pressed ? 0.85 : 1,
            })}>
            <SymbolView name={playing ? 'pause.fill' : 'play.fill'} tintColor="white" size={20} weight="bold" />
            <Text style={{ color: 'white', fontSize: 17, fontWeight: '700' }}>
              {playing ? 'Pause' : isCurrent ? 'Resume' : 'Listen Live'}
            </Text>
          </Pressable>

          <View
            style={{
              flexDirection: 'row',
              backgroundColor: 'rgba(118,118,128,0.18)',
              borderRadius: 18,
              borderCurve: 'continuous',
              paddingVertical: 16,
            }}>
            <Stat icon="dot.radiowaves.left.and.right" label="listeners" value={formatCount(station.listeners)} />
            <Stat icon="person.crop.circle" label="host" value={station.host.split(' ')[0]} />
            <Stat icon="antenna.radiowaves.left.and.right" label="dial" value={station.frequency.split(' ')[0]} />
          </View>

          <View style={{ gap: 10 }}>
            <Text style={{ color: 'rgba(235,235,245,0.6)', fontSize: 13, fontWeight: '700', letterSpacing: 0.4 }}>
              NOW PLAYING
            </Text>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 14 }}>
              <View
                style={{
                  width: 54,
                  height: 54,
                  borderRadius: 12,
                  borderCurve: 'continuous',
                  alignItems: 'center',
                  justifyContent: 'center',
                  experimental_backgroundImage: `linear-gradient(135deg, ${from} 0%, ${to} 100%)`,
                }}>
                <SymbolView name="music.note" tintColor="white" size={22} />
              </View>
              <View style={{ flex: 1, gap: 2 }}>
                <Text style={{ color: 'white', fontSize: 17, fontWeight: '700' }}>
                  {station.nowPlaying.title}
                </Text>
                <Text style={{ color: 'rgba(235,235,245,0.6)', fontSize: 14 }}>
                  {station.nowPlaying.artist}
                </Text>
              </View>
              <SymbolView name="waveform" tintColor={Accent} size={26} />
            </View>
          </View>

          <View style={{ gap: 2 }}>
            <Text style={{ color: 'rgba(235,235,245,0.6)', fontSize: 13, fontWeight: '700', letterSpacing: 0.4, marginBottom: 6 }}>
              UP NEXT
            </Text>
            {station.upNext.map((track, i) => (
              <TrackRow key={track.title} track={track} index={i + 1} />
            ))}
          </View>

          <View style={{ gap: 8 }}>
            <Text style={{ color: 'rgba(235,235,245,0.6)', fontSize: 13, fontWeight: '700', letterSpacing: 0.4 }}>
              ABOUT
            </Text>
            <Text selectable style={{ color: 'rgba(235,235,245,0.85)', fontSize: 15, lineHeight: 22 }}>
              {station.description}
            </Text>
            <Text style={{ color: 'rgba(235,235,245,0.5)', fontSize: 14 }}>
              Hosted by {station.host}
            </Text>
          </View>
        </View>
      </ScrollView>

      <Stack.Toolbar placement="right">
        <Stack.Toolbar.Button icon="square.and.arrow.up" onPress={() => {}} />
        <Stack.Toolbar.Menu icon="ellipsis.circle">
          <Stack.Toolbar.MenuAction icon="heart" onPress={() => {}}>
            Add to Favorites
          </Stack.Toolbar.MenuAction>
          <Stack.Toolbar.MenuAction icon="bell" onPress={() => {}}>
            Notify When Live
          </Stack.Toolbar.MenuAction>
          <Stack.Toolbar.MenuAction icon="moon.zzz" onPress={() => {}}>
            Sleep Timer
          </Stack.Toolbar.MenuAction>
        </Stack.Toolbar.Menu>
      </Stack.Toolbar>
    </>
  );
}
