import { Stack } from 'expo-router';
import { useMemo, useState } from 'react';
import { ScrollView, Text, useWindowDimensions, View } from 'react-native';

import { FeaturedCard, StationGridTile } from '@/components/station-card';
import { Accent } from '@/constants/theme';
import {
  FEATURED_STATION_ID,
  STATIONS,
  formatCount,
  totalListeners,
  type Station,
} from '@/data/stations';

type Sort = 'listeners' | 'name' | 'frequency';

export default function StationsScreen() {
  const [sort, setSort] = useState<Sort>('listeners');
  const [query, setQuery] = useState('');
  const { width } = useWindowDimensions();
  const columnGap = 16;
  const tileSize = Math.floor((width - 32 - columnGap) / 2);

  const featured = STATIONS.find((s) => s.id === FEATURED_STATION_ID) ?? STATIONS[0];

  const stations = useMemo(() => {
    const rest = STATIONS.filter((s) => s.id !== featured.id);
    const filtered = query
      ? rest.filter((s) =>
          `${s.name} ${s.genre} ${s.nowPlaying.artist}`.toLowerCase().includes(query.toLowerCase()),
        )
      : rest;
    const sorted = [...filtered];
    if (sort === 'listeners') sorted.sort((a, b) => b.listeners - a.listeners);
    if (sort === 'name') sorted.sort((a, b) => a.name.localeCompare(b.name));
    if (sort === 'frequency') sorted.sort((a, b) => parseFloat(a.frequency) - parseFloat(b.frequency));
    return sorted;
  }, [sort, query, featured.id]);

  const rows = useMemo(() => {
    const out: Station[][] = [];
    for (let i = 0; i < stations.length; i += 2) out.push(stations.slice(i, i + 2));
    return out;
  }, [stations]);

  return (
    <>
      <ScrollView
        style={{ flex: 1 }}
        contentInsetAdjustmentBehavior="automatic"
        contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 32, gap: 22 }}>
        <Text style={{ color: 'rgba(235,235,245,0.6)', fontSize: 14, fontWeight: '500' }}>
          {formatCount(totalListeners())} listening across {STATIONS.length} stations right now
        </Text>

        {query.length === 0 && <FeaturedCard station={featured} />}

        <View style={{ gap: 4 }}>
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: 6,
            }}>
            <Text style={{ color: 'white', fontSize: 22, fontWeight: '800' }}>
              {query ? 'Results' : 'All Stations'}
            </Text>
            <Text style={{ color: Accent, fontSize: 13, fontWeight: '700' }}>
              {stations.length} {stations.length === 1 ? 'station' : 'stations'}
            </Text>
          </View>

          <View style={{ gap: 22 }}>
            {rows.map((row, i) => (
              <View key={i} style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                {row.map((station) => (
                  <StationGridTile key={station.id} station={station} size={tileSize} />
                ))}
              </View>
            ))}
          </View>

          {stations.length === 0 && (
            <Text style={{ color: 'rgba(235,235,245,0.5)', paddingVertical: 24, textAlign: 'center' }}>
              No stations match “{query}”.
            </Text>
          )}
        </View>
      </ScrollView>

      <Stack.SearchBar
        placeholder="Stations, genres, artists"
        onChangeText={(e) => setQuery(e.nativeEvent.text)}
      />

      <Stack.Toolbar placement="right">
        <Stack.Toolbar.Button icon="heart" onPress={() => {}} />
        <Stack.Toolbar.Menu icon="line.3.horizontal.decrease.circle">
          <Stack.Toolbar.Menu inline title="Sort By">
            <Stack.Toolbar.MenuAction
              isOn={sort === 'listeners'}
              icon="person.2.fill"
              onPress={() => setSort('listeners')}>
              Most Listeners
            </Stack.Toolbar.MenuAction>
            <Stack.Toolbar.MenuAction
              isOn={sort === 'name'}
              icon="textformat"
              onPress={() => setSort('name')}>
              Name
            </Stack.Toolbar.MenuAction>
            <Stack.Toolbar.MenuAction
              isOn={sort === 'frequency'}
              icon="antenna.radiowaves.left.and.right"
              onPress={() => setSort('frequency')}>
              Frequency
            </Stack.Toolbar.MenuAction>
          </Stack.Toolbar.Menu>
        </Stack.Toolbar.Menu>
      </Stack.Toolbar>
    </>
  );
}
