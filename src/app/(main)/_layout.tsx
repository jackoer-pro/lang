// The app after setup: the 4 tabs, and the two sheets that open over them (APP_FLOW › Screens).
// Setup lives beside this group, not under it, so a back-swipe on Setup 1 never reaches the tabs.
import { Stack } from 'expo-router';

import { color } from '@/ui/tokens';

// The sheets always open over the tabs, even from a direct link.
export const unstable_settings = { anchor: '(tabs)' };

export default function MainLayout() {
  return (
    <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: color.bg } }}>
      <Stack.Screen name="(tabs)" />
      {/* Step 9 gives the editor its 17/600 sheet title with Hủy and Lưu. */}
      <Stack.Screen name="lich/[id]" options={{ presentation: 'formSheet' }} />
      <Stack.Screen name="khan-cap" options={{ presentation: 'formSheet' }} />
      <Stack.Screen name="dev/gallery" />
      <Stack.Screen name="dev/spike" />
    </Stack>
  );
}
