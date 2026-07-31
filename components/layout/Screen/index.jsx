/**
 * components/layout/Screen/index.jsx
 *
 * Full-screen wrapper. Applies the app background color and
 * sets up the status bar. Every screen in WearCare should be
 * wrapped in this component.
 *
 * Props:
 *   backgroundColor  — Override the default app background color
 *   style            — Additional style
 *   children         — Screen content
 */

import React from 'react';
import { View, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors } from '../../../theme';

export default function Screen({
  backgroundColor,
  style,
  children,
  edges = ['top', 'bottom'],
}) {
  return (
    <SafeAreaView
      style={[
        styles.screen,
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
  screen: {
    flex: 1,
  },
});
