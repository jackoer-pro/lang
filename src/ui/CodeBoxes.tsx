// The 4 Mã bố mẹ boxes over the iOS number pad (FRONTEND_GUIDELINES › Components › Code boxes).
// The screen owns the digits and the check (src/store/parent-code.ts); this only draws the state.
import { useRef, type ComponentRef } from 'react';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';

import { AppText } from './AppText';
import { Icon } from './Icon';
import { color, radius, size, space, type } from './tokens';

export type CodeStatus = 'typing' | 'done' | 'wrong' | 'off';

type Props = {
  label: string;
  /** 0–4 ASCII digits typed so far. */
  digits: string;
  status: CodeStatus;
  /** For `wrong` and `off`: the store's message ("Sai mã. Còn 4 lần thử"). */
  message?: string;
  onChangeDigits: (digits: string) => void;
};

export function CodeBoxes({ label, digits, status, message, onChangeDigits }: Props) {
  const input = useRef<ComponentRef<typeof TextInput>>(null);
  const open = status === 'typing' || status === 'wrong';
  return (
    <View style={styles.wrap}>
      <AppText style={[type.label, { color: color.muted }]}>{label}</AppText>
      <Pressable
        role="button"
        aria-label={label}
        accessibilityValue={{ text: `Đã nhập ${digits.length} số` }}
        disabled={!open}
        aria-disabled={!open}
        onPress={() => input.current?.focus()}
        style={styles.row}>
        {[0, 1, 2, 3].map((i) => {
          const filled = i < digits.length;
          const next = open && i === digits.length;
          return (
            <View key={i} style={[styles.box, (filled || next) && styles.boxActive]}>
              {filled && <View testID="code-dot" style={styles.dot} />}
            </View>
          );
        })}
        {status === 'done' && (
          <View style={styles.done}>
            <Icon name="tick" tint={color.ink} />
            <AppText style={[type.row, styles.doneText]}>Đã tạo</AppText>
          </View>
        )}
      </Pressable>
      {message && (status === 'wrong' || status === 'off') ? <AppText style={type.small}>{message}</AppText> : null}
      <TextInput
        ref={input}
        testID="code-input"
        value={digits}
        // ASCII digits only: the store refuses others (Step 5), so they never reach the boxes.
        onChangeText={(text) => onChangeDigits(text.replace(/[^0-9]/g, '').slice(0, 4))}
        editable={open}
        keyboardType="number-pad"
        maxLength={4}
        autoComplete="off"
        importantForAccessibility="no"
        accessibilityElementsHidden
        style={styles.hidden}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: space.sm },
  row: { flexDirection: 'row', alignItems: 'center', gap: space.sm2, minHeight: size.codeBox.height },
  box: {
    width: size.codeBox.width,
    height: size.codeBox.height,
    borderRadius: radius.input,
    backgroundColor: color.surface,
    borderWidth: 1.5,
    borderColor: color.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  boxActive: { borderColor: color.ink },
  dot: { width: size.codeBox.dot, height: size.codeBox.dot, borderRadius: size.codeBox.dot / 2, backgroundColor: color.text },
  done: { flexDirection: 'row', alignItems: 'center', gap: space.xs, marginLeft: space.xs },
  doneText: { fontFamily: type.label.fontFamily, color: color.ink },
  hidden: { position: 'absolute', width: 1, height: 1, opacity: 0 },
});
