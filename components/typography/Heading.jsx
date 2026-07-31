/**
 * components/typography/Heading.jsx
 *
 * 32px / 700 weight — Hero text for splash, welcome, success screens.
 * Carries `accessibilityRole="header"` for screen reader hierarchy.
 */

import React from 'react';
import { Text, StyleSheet } from 'react-native';
import { typography, colors } from '../../theme';

export default function Heading({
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
      accessibilityRole="header"
      accessibilityLabel={accessibilityLabel ?? (typeof children === 'string' ? children : undefined)}
      {...rest}
    >
      {children}
    </Text>
  );
}

const styles = StyleSheet.create({
  text: {
    ...typography.heading,
    color: colors.textPrimary,
  },
});
