import { Stack } from 'expo-router';
import { PlatformColor } from 'react-native';

/**
 * One shared Stack, instantiated once per tab segment. Each tab roots at its own
 * segment-named screen (index.tsx / browse.tsx / search.tsx) — resolved
 * automatically — while sharing station/[id].
 *
 * Titles are intentionally hidden (`headerTitle: ''`): the tab roots show a
 * transparent floating header with just toolbar items + search, and content
 * scrolls underneath. The detail screen sets its own title in its body.
 */
export default function StackLayout() {
  return (
    <Stack
      screenOptions={{
        headerTransparent: true,
        headerShadowVisible: false,
        headerBlurEffect: 'none',
        headerTitle: '',
        headerTitleStyle: { color: PlatformColor('label') },
        headerBackButtonDisplayMode: 'minimal',
        headerTintColor: PlatformColor('label'),
        contentStyle: { backgroundColor: '#000000' },
      }}
    />
  );
}
