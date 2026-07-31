/**
 * components/typography/Title.jsx
 *
 * 24px / 700 weight — Screen titles, card headers.
 */

import React from 'react';
import { Text, StyleSheet } from 'react-native';
import { typography, colors } from '../../theme';

export default function Title({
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
    ...typography.title,
    color: colors.textPrimary,
  },
});
