// Primary and text buttons (FRONTEND_GUIDELINES › Components). There is no spinner: while a key
// is read, the iOS scan sheet covers the screen, so "waiting" looks like the default.
import { Pressable, StyleSheet, View, type PressableProps } from 'react-native';

import { AppText } from './AppText';
import { color, radius, size, space, type } from './tokens';

type Props = Omit<PressableProps, 'children' | 'style'> & {
  label: string;
  /** The big Lắng action: 58 tall, 17/600. */
  big?: boolean;
  /** Shown under a disabled button: why it can't be pressed yet. */
  reason?: string;
};

export function PrimaryButton({ label, big, reason, disabled, ...rest }: Props) {
  return (
    <View style={styles.wrap}>
      <Pressable
        role="button"
        aria-label={label}
        disabled={disabled}
        aria-disabled={Boolean(disabled)}
        {...rest}
        style={({ pressed }) => [
          styles.primary,
          big && styles.big,
          disabled && styles.primaryDisabled,
          pressed && styles.pressed,
        ]}>
        <AppText style={[big ? type.buttonLg : type.button, { color: disabled ? color.muted : color.bg }]}>
          {label}
        </AppText>
      </Pressable>
      {disabled && reason ? <AppText style={[type.small, styles.reason]}>{reason}</AppText> : null}
    </View>
  );
}

export function TextButton({ label, disabled, ...rest }: Omit<Props, 'big' | 'reason'>) {
  return (
    <Pressable
      role="button"
      aria-label={label}
      disabled={disabled}
      aria-disabled={Boolean(disabled)}
      {...rest}
      style={({ pressed }) => [styles.text, disabled && styles.textDisabled, pressed && styles.pressed]}>
      <AppText style={[type.row, { color: color.muted }]}>{label}</AppText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: space.sm },
  primary: {
    minHeight: size.button,
    borderRadius: radius.button,
    backgroundColor: color.ink,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: space.lg,
    paddingVertical: space.sm,
  },
  big: { minHeight: size.buttonLg },
  primaryDisabled: { backgroundColor: color.border },
  pressed: { opacity: 0.85 },
  reason: { color: color.muted, textAlign: 'center' },
  text: {
    minHeight: size.textButton,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: space.sm,
    alignSelf: 'center',
  },
  textDisabled: { opacity: 0.45 },
});
