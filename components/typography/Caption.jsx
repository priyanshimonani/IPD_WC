/**
 * components/typography/Caption.jsx
 *
 * 13px / 400 weight — Helper text, timestamps, field hints.
 * Always muted — never competes with body text.
 */

import React from 'react';
import { Text, StyleSheet } from 'react-native';
import { typography, colors } from '../../theme';

export default function Caption({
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
    ...typography.caption,
    color: colors.textSecondary,
  },
});
