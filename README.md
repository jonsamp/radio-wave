# 📻 Radio Wave

A music/radio-station demo app built to show off the new **iOS-only liquid glass navigation** APIs in Expo Router (SDK 55+). Made for a YouTube feature walkthrough.

> iOS 26 + Expo SDK 56. Best viewed on an iOS 26 simulator/device (iPhone 17 Pro etc.) where the liquid glass effects are native.

## Featured APIs

| API | Where it's used |
| --- | --- |
| **`Stack.Toolbar`** (header buttons + menus) | `src/app/(index,browse,search)/index.tsx` (sort menu + favorites), `browse.tsx` (layout menu), `station/[id].tsx` (share + overflow menu) |
| **`Link.AppleZoom` / `Link.AppleZoomTarget`** | Station cards (`src/components/station-card.tsx`) zoom into the detail banner (`station/[id].tsx`) |
| **`NativeTabs.BottomAccessory`** | Persistent now-playing mini player (`src/components/player/mini-player.tsx`), adapts between `regular` and `inline` via `usePlacement()` |
| **`NativeTabs` liquid glass tab bar** | `src/app/_layout.tsx` with `minimizeBehavior="onScrollDown"` and a `role="search"` tab |

## Structure

```
src/
  app/
    _layout.tsx                      # NativeTabs + BottomAccessory (mini player) + PlayerProvider
    (index,browse,search)/           # one shared Stack, instantiated per tab segment
      _layout.tsx                    # Stack config (transparent large-title headers)
      index.tsx                      # Stations — featured hero + list (zoom cards), header toolbar
      browse.tsx                     # Browse — genre shelves, toolbar layout menu
      search.tsx                     # Search — role="search" tab, genre chips + results
      station/[id].tsx               # Station detail — AppleZoomTarget banner + header toolbar
  components/
    player/                          # PlayerProvider context + mini-player accessory
    station-card.tsx                 # zoomable list row + featured hero card
    station-artwork.tsx              # CSS-gradient artwork tile with SF Symbol
  data/stations.ts                   # mock radio stations
```

All station data is mocked in `src/data/stations.ts`.

## Run it

```bash
npx expo start --ios     # opens in Expo Go on an iOS simulator
# or, for a full native build:
npx expo run:ios
```

Tap a station to see the **Apple zoom transition**, hit play to light up the **mini-player accessory**, and use the **header toolbars / menus** on each tab.
