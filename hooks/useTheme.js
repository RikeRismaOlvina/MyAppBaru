// hooks/useTheme.js
// Hook untuk mendeteksi Dark Mode / Light Mode secara otomatis

import { useColorScheme } from 'react-native';
import Colors from '../constants/Colors';

export function useTheme() {
  const colorScheme = useColorScheme(); // 'dark' atau 'light'
  const isDark = colorScheme === 'dark';
  const colors = isDark ? Colors.dark : Colors.light;

  return { isDark, colors, colorScheme };
}
