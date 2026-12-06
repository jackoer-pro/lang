// Root stack: setup, then the app (APP_FLOW › Screens).
import { BeVietnamPro_400Regular, BeVietnamPro_500Medium, BeVietnamPro_600SemiBold } from '@expo-google-fonts/be-vietnam-pro';
import { Lora_400Regular_Italic, Lora_600SemiBold } from '@expo-google-fonts/lora';
import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';

import { color } from '@/ui/tokens';

SplashScreen.preventAutoHideAsync();


export default function RootLayout() {
  // The fonts ship inside the app bundle; nothing is fetched (TECH_STACK › Not allowed).
  const [loaded, error] = useFonts({
    Lora_600SemiBold,
    Lora_400Regular_Italic,
    BeVietnamPro_400Regular,
    BeVietnamPro_500Medium,
    BeVietnamPro_600SemiBold,
  });

  useEffect(() => {
    if (loaded || error) SplashScreen.hideAsync();
  }, [loaded, error]);

  // If a font fails, the system font is a better fallback than a blank screen.
  if (!loaded && !error) return null;

  return (
    <>
      <StatusBar style="dark" />
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: color.bg },
        }}>
        {/* Step 7 guards these two with Stack.Protected: setup until it's done, then the app. */}
        <Stack.Screen name="(main)" />
        <Stack.Screen name="setup" />
      </Stack>
    </>
  );
}
