/**
 * components/layout/PageContainer/index.jsx
 *
 * Scrollable page container with:
 * - Standard horizontal padding (24dp)
 * - keyboardShouldPersistTaps="handled" for form screens
 * - Keyboard-aware scrolling
 *
 * Props:
 *   style                  — ScrollView style
 *   contentContainerStyle  — Content container style
 *   children               — Page content
 *   ...rest                — Forwarded to ScrollView
 */

import React from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import { spacing } from '../../../theme';

export default function PageContainer({
  style,
  contentContainerStyle,
  children,
  ...rest
}) {
  return (
    <ScrollView
      style={[styles.scroll, style]}
      contentContainerStyle={[styles.content, contentContainerStyle]}
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}
      bounces={false}
      {...rest}
    >
      {children}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: {
    flex: 1,
  },
  content: {
    flexGrow: 1,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
    paddingBottom: spacing.xxl,
  },
});
