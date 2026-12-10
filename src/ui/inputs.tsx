// Segmented control, switch and text input (FRONTEND_GUIDELINES › Components).
import { useState } from 'react';
import { Platform, Pressable, StyleSheet, Switch, TextInput, View, type TextInputProps } from 'react-native';

import { AppText } from './AppText';
import { color, font, maxFontScale, radius, shadow, size, space, type } from './tokens';

type SegmentedProps<T extends string> = {
  /** What the choice is, for VoiceOver ("Lắng trong bao lâu"). */
  label: string;
  options: readonly T[];
  value: T;
  onChange: (value: T) => void;
  /** During a block the length can't change. */
  disabled?: boolean;
};

// The chips are 40 tall inside a 3-point track, as on the boards; the 3-point hit slop makes each
// one a 46-point target.
const TRACK = 3;

export function Segmented<T extends string>({ label, options, value, onChange, disabled }: SegmentedProps<T>) {
  return (
    <View role="radiogroup" aria-label={label} style={[styles.track, disabled && styles.disabled]}>
      {options.map((option) => {
        const selected = option === value;
        return (
          <Pressable
            key={option}
            role="button"
            aria-label={option}
            aria-selected={selected}
            aria-disabled={Boolean(disabled)}
            disabled={disabled}
            hitSlop={TRACK}
            onPress={() => onChange(option)}
            style={[styles.chip, selected && styles.chipSelected]}>
            <AppText numberOfLines={1} style={selected ? type.segmentActive : type.segment}>
              {option}
            </AppText>
          </Pressable>
        );
      })}
    </View>
  );
}

type ToggleProps = {
  label: string;
  value: boolean;
  onValueChange: (value: boolean) => void;
  disabled?: boolean;
};

/** The iOS switch, `ink` when on. React Native's own Switch reports on / off to VoiceOver. */
export function Toggle({ label, value, onValueChange, disabled }: ToggleProps) {
  return (
    <Switch
      accessibilityLabel={label}
      value={value}
      onValueChange={onValueChange}
      disabled={disabled}
      trackColor={{ false: color.border, true: color.ink }}
      ios_backgroundColor={color.border}
      // The iOS thumb is white by itself; react-native-web paints the "on" thumb teal unless told.
      {...(Platform.OS === 'web' ? { activeThumbColor: color.surface } : {})}
    />
  );
}

type FieldProps = Omit<TextInputProps, 'style'> & {
  label: string;
  /** Shown under the field in `text`; the screen disables Lưu while it is set. */
  error?: string;
};

export function TextField({ label, error, onFocus, onBlur, ...rest }: FieldProps) {
  const [focused, setFocused] = useState(false);
  return (
    <View style={styles.field}>
      <AppText style={[type.label, { color: color.muted }]}>{label}</AppText>
      <TextInput
        accessibilityLabel={label}
        accessibilityHint={error}
        maxFontSizeMultiplier={maxFontScale}
        placeholderTextColor={color.muted}
        {...rest}
        onFocus={(e) => {
          setFocused(true);
          onFocus?.(e);
        }}
        onBlur={(e) => {
          setFocused(false);
          onBlur?.(e);
        }}
        style={[styles.input, focused && styles.inputFocused]}
      />
      {error ? <AppText style={type.small}>{error}</AppText> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  track: {
    flexDirection: 'row',
    gap: 2,
    padding: TRACK,
    borderRadius: radius.chip + TRACK,
    backgroundColor: color.banner,
  },
  disabled: { opacity: 0.6 },
  // Each chip starts at its own width, then all grow alike, so a long label ("Đến khi chạm") gets more room.
  chip: {
    flexGrow: 1,
    flexBasis: 'auto',
    minHeight: size.segment,
    borderRadius: radius.chip,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: space.xxs,
  },
  chipSelected: { backgroundColor: color.bg, ...shadow.chip },
  field: { gap: space.xs },
  input: {
    minHeight: size.input,
    borderWidth: 1,
    borderColor: color.border,
    borderRadius: radius.input,
    backgroundColor: color.surface,
    paddingHorizontal: space.md2,
    fontFamily: font.viet400,
    fontSize: type.body.fontSize,
    color: color.text,
  },
  inputFocused: { borderColor: color.ink },
});
