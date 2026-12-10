// Every piece of text in the app: follows Dynamic Type up to 1.35× and defaults to the `text` colour.
import { Text, type TextProps } from 'react-native';

import { color, maxFontScale } from './tokens';

export function AppText({ style, ...props }: TextProps) {
  return <Text maxFontSizeMultiplier={maxFontScale} {...props} style={[{ color: color.text }, style]} />;
}
