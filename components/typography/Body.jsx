/**
 * components/typography/Body.jsx
 *
 * 16px / 400 weight — General paragraph text, form descriptions, explanations.
 * Default color is textSecondary for comfortable reading.
 */

import React from 'react';
import { Text, StyleSheet } from 'react-native';
import { typography, colors } from '../../theme';

export default function Body({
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
    ...typography.body,
    color: colors.textSecondary,
  },
});
