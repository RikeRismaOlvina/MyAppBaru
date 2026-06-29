// hooks/useOTAUpdate.js
// Hook untuk Over-The-Air (OTA) Updates
// OTA = update JS langsung ke user tanpa perlu upload ulang ke Play Store

import { useEffect, useState } from 'react';
import * as Updates from 'expo-updates';
import { Alert } from 'react-native';

export function useOTAUpdate() {
  const [isUpdateAvailable, setIsUpdateAvailable] = useState(false);
  const [isChecking, setIsChecking] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);

  useEffect(() => {
    checkForUpdates();
  }, []);

  async function checkForUpdates() {
    // OTA hanya berjalan di production build, bukan saat development
    if (__DEV__) {
      console.log('[OTA] Mode DEV - skip cek update');
      return;
    }

    try {
      setIsChecking(true);
      console.log('[OTA] Memeriksa update...');

      const update = await Updates.checkForUpdateAsync();

      if (update.isAvailable) {
        setIsUpdateAvailable(true);
        Alert.alert(
          '🎉 Update Tersedia!',
          'Ada versi baru. Update sekarang?',
          [
            { text: 'Nanti', style: 'cancel' },
            { text: 'Update', onPress: downloadAndApplyUpdate },
          ]
        );
      } else {
        console.log('[OTA] Tidak ada update baru.');
      }
    } catch (error) {
      console.error('[OTA] Error cek update:', error);
    } finally {
      setIsChecking(false);
    }
  }

  async function downloadAndApplyUpdate() {
    try {
      setIsDownloading(true);
      await Updates.fetchUpdateAsync();
      Alert.alert('Siap!', 'Update diunduh. App akan restart.', [
        { text: 'OK', onPress: async () => await Updates.reloadAsync() },
      ]);
    } catch (error) {
      console.error('[OTA] Gagal download update:', error);
      Alert.alert('Gagal', 'Tidak dapat mengunduh update.');
    } finally {
      setIsDownloading(false);
    }
  }

  return {
    isUpdateAvailable,
    isChecking,
    isDownloading,
    checkForUpdates,
  };
}
