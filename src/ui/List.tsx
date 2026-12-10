// Surfaces: list groups and rows, cards and banners (FRONTEND_GUIDELINES › Components).
import { Children, Fragment, type ReactNode } from 'react';
import { Pressable, StyleSheet, View, type ViewProps } from 'react-native';

import { AppText } from './AppText';
import { Icon, type IconName } from './Icon';
import { color, radius, size, space, type } from './tokens';

export function ListGroup({ title, children }: { title?: string; children: ReactNode }) {
  const rows = Children.toArray(children);
  return (
    <View>
      {title ? <AppText style={[type.label, styles.groupTitle]}>{title}</AppText> : null}
      <View style={styles.group}>
        {rows.map((row, i) => (
          <Fragment key={i}>
            {i > 0 && <View testID="divider" style={styles.divider} />}
            {row}
          </Fragment>
        ))}
      </View>
    </View>
  );
}

type RowProps = {
  label: string;
  value?: string;
  /** Opens something: shows a chevron. */
  onPress?: () => void;
  /** Read-only, with the reason ("Chỉ sửa được khi không đang lắng", "Cần chìa hoặc mã bố mẹ"). */
  readOnly?: string;
};

export function Row({ label, value, onPress, readOnly }: RowProps) {
  const icon: IconName | null = readOnly ? 'lock' : onPress ? 'chevron' : null;
  return (
    <Pressable
      role={onPress ? 'button' : undefined}
      aria-label={value ? `${label}, ${value}` : label}
      accessibilityHint={readOnly}
      disabled={!onPress}
      onPress={onPress}
      style={({ pressed }) => [styles.row, pressed && styles.pressed]}>
      <View style={styles.rowText}>
        <AppText style={type.row}>{label}</AppText>
        {readOnly ? <AppText style={[type.label, styles.sublabel]}>{readOnly}</AppText> : null}
      </View>
      {value ? <AppText style={[type.row, styles.value]}>{value}</AppText> : null}
      {icon && <Icon name={icon} />}
    </Pressable>
  );
}

export function Card({ style, ...props }: ViewProps) {
  return <View {...props} style={[styles.card, style]} />;
}

/** Info and warning banners look the same; only the words differ. Never red. */
export function Banner({ icon, children }: { icon: IconName; children: ReactNode }) {
  return (
    <View style={styles.banner}>
      <Icon name={icon} tint={color.ink} px={size.icon} />
      <AppText style={[type.small, styles.bannerText]}>{children}</AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  groupTitle: { color: color.muted, marginBottom: space.xs, marginLeft: space.xxs },
  group: {
    backgroundColor: color.surface,
    borderWidth: 1,
    borderColor: color.border,
    borderRadius: radius.button,
    overflow: 'hidden',
  },
  divider: { height: 1, backgroundColor: color.border, marginLeft: space.lg },
  row: {
    minHeight: size.row,
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.sm2,
    paddingVertical: space.sm,
    paddingHorizontal: space.lg,
  },
  pressed: { backgroundColor: color.banner },
  rowText: { flex: 1, gap: 2 },
  sublabel: { fontFamily: type.small.fontFamily, color: color.muted },
  value: { color: color.muted, flexShrink: 1, textAlign: 'right' },
  card: {
    backgroundColor: color.surface,
    borderWidth: 1,
    borderColor: color.border,
    borderRadius: radius.card,
    padding: space.lg,
  },
  banner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.sm2,
    backgroundColor: color.banner,
    borderRadius: radius.button,
    paddingVertical: space.md,
    paddingHorizontal: space.md2,
  },
  bannerText: { flex: 1 },
});
