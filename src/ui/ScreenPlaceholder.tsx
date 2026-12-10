// A stand-in for a screen that a later plan step builds. It already uses the real tokens, fonts and
// primary button, so the skeleton shows the type scale and colours on every route.
import { Link, type Href } from 'expo-router';
import type { ReactNode } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AppText } from './AppText';
import { PrimaryButton } from './Button';
import { color, radius, space, type } from './tokens';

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
        <AppText accessibilityRole="header" style={type.title}>
          {title}
        </AppText>
        <AppText style={type.body}>{purpose}</AppText>
        <View style={styles.banner}>
          <AppText style={[type.small, styles.muted]}>{step}</AppText>
        </View>
        {children}
      </ScrollView>
      {next && (
        <View style={[styles.footer, { paddingBottom: sheet ? space.side : Math.max(insets.bottom, space.side) }]}>
          <Link href={next.href} asChild>
            <PrimaryButton label={next.label} />
          </Link>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: color.bg },
  content: { paddingHorizontal: space.side, paddingBottom: space.xl, gap: space.md2 },
  muted: { color: color.muted },
  banner: {
    backgroundColor: color.banner,
    borderRadius: radius.button,
    paddingVertical: space.md,
    paddingHorizontal: space.md2,
  },
  footer: { paddingHorizontal: space.side, paddingTop: space.md },
});
