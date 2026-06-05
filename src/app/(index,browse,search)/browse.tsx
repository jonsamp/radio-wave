import { Link, Stack } from 'expo-router';
import { SymbolView } from 'expo-symbols';
import { useMemo, useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';

import { Accent } from '@/constants/theme';
import { formatCount, stationsByGenre, type Station } from '@/data/stations';

function sumListeners(stations: Station[]) {
  return stations.reduce((total, s) => total + s.listeners, 0);
}

/**
 * A full-width genre category banner — a colorful gradient row with the genre
 * name and a tally, themed by its most-popular station. Tapping it opens that
 * station. Deliberately a different shape from the Stations grid.
 */
function GenreBanner({ genre, stations }: { genre: string; stations: Station[] }) {
  const top = [...stations].sort((a, b) => b.listeners - a.listeners)[0];
  const [from, to] = top.gradient;
  const liveCount = stations.filter((s) => s.isLive).length;

  return (
    <Link href={`/station/${top.id}`} asChild>
      <Link.Trigger>
        <Pressable style={({ pressed }) => ({ opacity: pressed ? 0.9 : 1 })}>
          {/*
            Gradient + rounding live on this View — Pressable silently drops
            `experimental_backgroundImage` (and then the rest of its style).
          */}
          <View
            collapsable={false}
            style={{
              height: 100,
              borderRadius: 22,
              borderCurve: 'continuous',
              overflow: 'hidden',
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
              paddingLeft: 20,
              paddingRight: 16,
              experimental_backgroundImage: `linear-gradient(115deg, ${from} 0%, ${to} 100%)`,
            }}>
            <View style={{ flex: 1, gap: 6 }}>
              <Text style={{ color: 'white', fontSize: 24, fontWeight: '800' }}>{genre}</Text>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 7 }}>
                <Text style={{ color: 'white', fontSize: 13, fontWeight: '700' }}>
                  {stations.length} {stations.length === 1 ? 'station' : 'stations'}
                </Text>
                <View style={{ width: 3, height: 3, borderRadius: 2, backgroundColor: 'rgba(255,255,255,0.65)' }} />
                <Text style={{ color: 'rgba(255,255,255,0.9)', fontSize: 13, fontWeight: '600' }}>
                  {formatCount(sumListeners(stations))} listening
                </Text>
                {liveCount > 0 && (
                  <>
                    <View style={{ width: 3, height: 3, borderRadius: 2, backgroundColor: 'rgba(255,255,255,0.65)' }} />
                    <Text style={{ color: 'white', fontSize: 13, fontWeight: '800' }}>{liveCount} live</Text>
                  </>
                )}
              </View>
            </View>
            <View
              style={{
                width: 58,
                height: 58,
                borderRadius: 17,
                borderCurve: 'continuous',
                backgroundColor: 'rgba(255,255,255,0.22)',
                alignItems: 'center',
                justifyContent: 'center',
              }}>
              <SymbolView name={top.symbol} tintColor="white" weight="semibold" size={28} />
            </View>
          </View>
        </Pressable>
      </Link.Trigger>
    </Link>
  );
}

export default function BrowseScreen() {
  const [query, setQuery] = useState('');
  const [sortBy, setSortBy] = useState<'popularity' | 'name'>('popularity');

  const sections = useMemo(() => {
    let all = stationsByGenre();
    if (query) {
      const q = query.toLowerCase();
      all = all.filter(
        (section) =>
          section.genre.toLowerCase().includes(q) ||
          section.stations.some((s) => s.name.toLowerCase().includes(q)),
      );
    }
    return [...all].sort((a, b) =>
      sortBy === 'popularity'
        ? sumListeners(b.stations) - sumListeners(a.stations)
        : a.genre.localeCompare(b.genre),
    );
  }, [query, sortBy]);

  return (
    <>
      <ScrollView
        style={{ flex: 1 }}
        contentInsetAdjustmentBehavior="automatic"
        contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 32, gap: 14 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 2 }}>
          <Text style={{ color: 'white', fontSize: 28, fontWeight: '800' }}>Browse</Text>
          <Text style={{ color: Accent, fontSize: 13, fontWeight: '700' }}>{sections.length} genres</Text>
        </View>

        {sections.map((section) => (
          <GenreBanner key={section.genre} genre={section.genre} stations={section.stations} />
        ))}

        {sections.length === 0 && (
          <Text style={{ color: 'rgba(235,235,245,0.5)', paddingVertical: 40, textAlign: 'center' }}>
            Nothing here for “{query}”.
          </Text>
        )}
      </ScrollView>

      <Stack.SearchBar
        placeholder="Browse genres & stations"
        onChangeText={(e) => setQuery(e.nativeEvent.text)}
      />

      <Stack.Toolbar placement="right">
        <Stack.Toolbar.Menu icon="arrow.up.arrow.down.circle">
          <Stack.Toolbar.Menu inline title="Sort Genres">
            <Stack.Toolbar.MenuAction
              isOn={sortBy === 'popularity'}
              icon="flame"
              onPress={() => setSortBy('popularity')}>
              Most Popular
            </Stack.Toolbar.MenuAction>
            <Stack.Toolbar.MenuAction
              isOn={sortBy === 'name'}
              icon="textformat"
              onPress={() => setSortBy('name')}>
              Name
            </Stack.Toolbar.MenuAction>
          </Stack.Toolbar.Menu>
        </Stack.Toolbar.Menu>
      </Stack.Toolbar>
    </>
  );
}
