/**
 * components/typography/Label.jsx
 *
 * 12px / 600 weight — Form field labels, small uppercase tags, status chips.
 * Strong weight at small size keeps it legible for seniors.
 */

import React from 'react';
import { Text, StyleSheet } from 'react-native';
import { typography, colors } from '../../theme';

export default function Label({
  children,
  color,
  align,
  style,
  numberOfLines,
  accessibilityLabel,
  ...rest
}) {
  return (
    <Text
      style={[
        styles.text,
        align && { textAlign: align },
        color && { color },
        style,
      ]}
      numberOfLines={numberOfLines}
      allowFontScaling
      accessibilityLabel={accessibilityLabel ?? (typeof children === 'string' ? children : undefined)}
      {...rest}
    >
      {children}
    </Text>
  );
}

const styles = StyleSheet.create({
  text: {
    ...typography.label,
    color: colors.textPrimary,
  },
});
