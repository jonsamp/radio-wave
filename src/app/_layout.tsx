import { ThemeProvider, DarkTheme } from 'expo-router';
import { NativeTabs } from 'expo-router/unstable-native-tabs';

import { MiniPlayer } from '@/components/player/mini-player';
import { PlayerProvider } from '@/components/player/player-context';
import { Accent } from '@/constants/theme';

export default function RootLayout() {
  return (
    <ThemeProvider value={DarkTheme}>
      <PlayerProvider>
        <NativeTabs minimizeBehavior="onScrollDown" tintColor={Accent}>
          <NativeTabs.BottomAccessory>
            <MiniPlayer />
          </NativeTabs.BottomAccessory>

          <NativeTabs.Trigger name="(index)">
            <NativeTabs.Trigger.Icon sf="dot.radiowaves.left.and.right" />
            <NativeTabs.Trigger.Label>Stations</NativeTabs.Trigger.Label>
          </NativeTabs.Trigger>

          <NativeTabs.Trigger name="(browse)">
            <NativeTabs.Trigger.Icon sf="square.grid.2x2.fill" />
            <NativeTabs.Trigger.Label>Browse</NativeTabs.Trigger.Label>
          </NativeTabs.Trigger>

          <NativeTabs.Trigger name="(search)" role="search">
            <NativeTabs.Trigger.Label>Search</NativeTabs.Trigger.Label>
          </NativeTabs.Trigger>
        </NativeTabs>
      </PlayerProvider>
    </ThemeProvider>
  );
}
