import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';

import * as Notifications from 'expo-notifications';

import { useColorScheme } from '@/hooks/use-color-scheme';
import { supabase } from '../lib/supabase';
import { scheduleMedicationNotification } from '../utils/notifications';

// 🔔 REQUIRED
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

export default function RootLayout() {
  const colorScheme = useColorScheme();

  useEffect(() => {
    const setup = async () => {
      try {
        // ✅ ANDROID CHANNEL (THIS FIXES FAIL ISSUE)
        await Notifications.setNotificationChannelAsync('default', {
          name: 'default',
          importance: Notifications.AndroidImportance.MAX,
          sound: 'default',
        });

        // ✅ Permission
        const { status } = await Notifications.requestPermissionsAsync();
        if (status !== 'granted') {
          console.log('Permission not granted');
          return;
        }

        // ✅ Load meds
        const { data } = await supabase.from('medications').select('*');

        for (const item of data || []) {
          if (item?.name && item?.time) {
            await scheduleMedicationNotification(item.name, item.time);
          }
        }
      } catch (error) {
        console.log('Layout error:', error);
      }
    };

    setup();
  }, []);

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="modal" options={{ presentation: 'modal' }} />
      </Stack>

      <StatusBar style="auto" />
    </ThemeProvider>
  );
}
