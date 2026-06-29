// App.js — Entry point utama

import { useEffect, useCallback, useState } from 'react';
import { View } from 'react-native';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import HomeScreen from './screens/HomeScreen';
import { useTheme } from './hooks/useTheme';

// Tahan splash screen agar tidak langsung hilang
SplashScreen.preventAutoHideAsync();

function RootLayout() {
  const { isDark } = useTheme();
  return (
    <>
      <StatusBar style={isDark ? 'light' : 'dark'} />
      <HomeScreen />
    </>
  );
}

export default function App() {
  const [appIsReady, setAppIsReady] = useState(false);

  useEffect(() => {
    async function prepare() {
      try {
        // Simulasi loading awal (fetch data, load font, dll)
        await new Promise(resolve => setTimeout(resolve, 1000));
      } catch (e) {
        console.warn('[App] Error persiapan:', e);
      } finally {
        setAppIsReady(true);
      }
    }
    prepare();
  }, []);

  const onLayoutRootView = useCallback(async () => {
    if (appIsReady) {
      await SplashScreen.hideAsync();
    }
  }, [appIsReady]);

  if (!appIsReady) return null;

  return (
    <View style={{ flex: 1 }} onLayout={onLayoutRootView}>
      <RootLayout />
    </View>
  );
}
