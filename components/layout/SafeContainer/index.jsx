/**
 * components/layout/SafeContainer/index.jsx
 *
 * Lightweight SafeAreaView that applies the app surface/background color.
 * Use when you only need safe area insets without scroll behavior.
 *
 * Props:
 *   backgroundColor  — Override background
 *   style            — Additional style
 *   children         — Content
 */

import React from 'react';
import { StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors } from '../../../theme';

export default function SafeContainer({
  backgroundColor,
  style,
  children,
  edges = ['top', 'bottom'],
}) {
  return (
    <SafeAreaView
      style={[
        styles.container,
        { backgroundColor: backgroundColor ?? colors.background },
        style,
      ]}
      edges={edges}
    >
      {children}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
