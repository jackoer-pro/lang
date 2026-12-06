// A stand-in for a screen that a later plan step builds. It already uses the real tokens and
// fonts, so the skeleton shows the type scale and colours on every route.
import { Link, type Href } from 'expo-router';
import type { ReactNode } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { color, maxFontScale, radius, size, space, type } from './tokens';

type Props = {
  title: string;
  /** What the screen is for, from APP_FLOW › Screens. */
  purpose: string;
  /** The IMPLEMENTATION_PLAN step that builds it. */
  step: string;
  /** A primary button to the next screen, so the skeleton can be walked end to end. */
  next?: { label: string; href: Href };
  /** Sheets have no top inset: iOS draws them below the status bar. */
  sheet?: boolean;
  children?: ReactNode;
};

export function ScreenPlaceholder({ title, purpose, step, next, sheet, children }: Props) {
  const insets = useSafeAreaInsets();
  return (
    <View style={styles.screen}>
      <ScrollView
        contentContainerStyle={[styles.content, { paddingTop: (sheet ? 0 : insets.top) + space.xl }]}>
        <Text accessibilityRole="header" maxFontSizeMultiplier={maxFontScale} style={[type.title, styles.text]}>
          {title}
        </Text>
        <Text maxFontSizeMultiplier={maxFontScale} style={[type.body, styles.text]}>
          {purpose}
        </Text>
        <View style={styles.banner}>
          <Text maxFontSizeMultiplier={maxFontScale} style={[type.small, styles.muted]}>
            {step}
          </Text>
        </View>
        {children}
      </ScrollView>
      {next && (
        <View style={[styles.footer, { paddingBottom: sheet ? space.side : Math.max(insets.bottom, space.side) }]}>
          <Link href={next.href} asChild>
            <Pressable
              accessibilityRole="button"
              style={({ pressed }) => [styles.primary, pressed && styles.pressed]}>
              <Text maxFontSizeMultiplier={maxFontScale} style={[type.button, styles.primaryText]}>
                {next.label}
              </Text>
            </Pressable>
          </Link>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: color.bg },
  content: { paddingHorizontal: space.side, paddingBottom: space.xl, gap: space.md2 },
  text: { color: color.text },
  muted: { color: color.muted },
  banner: {
    backgroundColor: color.banner,
    borderRadius: radius.button,
    paddingVertical: space.md,
    paddingHorizontal: space.md2,
  },
  footer: { paddingHorizontal: space.side, paddingTop: space.md },
  primary: {
    minHeight: size.button,
    borderRadius: radius.button,
    backgroundColor: color.ink,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: space.lg,
  },
  pressed: { opacity: 0.85 },
  primaryText: { color: color.bg },
});
