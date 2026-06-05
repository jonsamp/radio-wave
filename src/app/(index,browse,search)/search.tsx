import { Stack } from 'expo-router';
import { useMemo, useState } from 'react';
import { ScrollView, Text, View } from 'react-native';

import { StationCard } from '@/components/station-card';
import { GENRES, STATIONS } from '@/data/stations';

export default function SearchScreen() {
  const [query, setQuery] = useState('');

  const results = useMemo(() => {
    if (!query) return [...STATIONS].sort((a, b) => b.listeners - a.listeners);
    const q = query.toLowerCase();
    return STATIONS.filter((s) =>
      `${s.name} ${s.genre} ${s.nowPlaying.artist} ${s.nowPlaying.title} ${s.frequency}`
        .toLowerCase()
        .includes(q),
    );
  }, [query]);

  return (
    <>
      <ScrollView
        style={{ flex: 1 }}
        contentInsetAdjustmentBehavior="automatic"
        keyboardDismissMode="on-drag"
        contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 32, gap: 14 }}>
        {query.length === 0 && (
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8, paddingTop: 4 }}>
            {GENRES.map((genre) => (
              <View
                key={genre}
                style={{
                  paddingHorizontal: 14,
                  paddingVertical: 8,
                  borderRadius: 18,
                  backgroundColor: 'rgba(118,118,128,0.24)',
                }}>
                <Text style={{ color: 'white', fontSize: 14, fontWeight: '600' }}>{genre}</Text>
              </View>
            ))}
          </View>
        )}

        <Text style={{ color: 'rgba(235,235,245,0.6)', fontSize: 13, fontWeight: '600', marginTop: 4 }}>
          {query ? `${results.length} result${results.length === 1 ? '' : 's'}` : 'Top Stations'}
        </Text>

        {results.map((station) => (
          <StationCard key={station.id} station={station} />
        ))}

        {results.length === 0 && (
          <Text style={{ color: 'rgba(235,235,245,0.5)', paddingVertical: 40, textAlign: 'center' }}>
            No stations match “{query}”.
          </Text>
        )}
      </ScrollView>

      <Stack.SearchBar
        placeholder="Search stations"
        onChangeText={(e) => setQuery(e.nativeEvent.text)}
        autoFocus
      />
    </>
  );
}
