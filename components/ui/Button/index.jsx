/**
 * components/ui/Button/index.jsx
 *
 * Reusable button with four variants, loading state, and
 * a scale press micro-interaction for tactile feedback.
 *
 * Props:
 *   label       — Button text (required)
 *   onPress     — Press handler
 *   variant     — 'primary' | 'secondary' | 'outline' | 'ghost'
 *   loading     — Shows inline spinner, preserves button size
 *   disabled    — Grays out, blocks interaction
 *   fullWidth   — Stretches to container width (default: true)
 *   leftIcon    — Ionicons icon name (string)
 *   rightIcon   — Ionicons icon name (string)
 *   style       — Additional style override
 */

import React, { useRef } from 'react';
import {
  Pressable,
  Text,
  StyleSheet,
  Animated,
  View,
  ActivityIndicator,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, radius, typography } from '../../../theme';

// ── Variant Definitions ────────────────────────────────────────
const VARIANTS = {
  primary: {
    bg: colors.primaryBlue,
    bgDisabled: colors.disabled,
    text: colors.surface,
    textDisabled: colors.surface,
    border: 'transparent',
    spinnerColor: colors.surface,
  },
  secondary: {
    bg: colors.primaryTeal,
    bgDisabled: colors.disabled,
    text: colors.surface,
    textDisabled: colors.surface,
    border: 'transparent',
    spinnerColor: colors.surface,
  },
  outline: {
    bg: 'transparent',
    bgDisabled: 'transparent',
    text: colors.primaryBlue,
    textDisabled: colors.disabled,
    border: colors.primaryBlue,
    borderDisabled: colors.disabled,
    spinnerColor: colors.primaryBlue,
  },
  ghost: {
    bg: 'transparent',
    bgDisabled: 'transparent',
    text: colors.primaryBlue,
    textDisabled: colors.disabled,
    border: 'transparent',
    spinnerColor: colors.primaryBlue,
  },
};

export default function Button({
  label,
  onPress,
  variant = 'primary',
  loading = false,
  disabled = false,
  fullWidth = true,
  leftIcon,
  rightIcon,
  style,
  labelStyle,
  accessibilityLabel,
  accessibilityHint,
  ...rest
}) {
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const v = VARIANTS[variant] ?? VARIANTS.primary;
  const isDisabled = disabled || loading;

  const handlePressIn = () => {
    Animated.timing(scaleAnim, {
      toValue: 0.96,
      duration: 100,
      useNativeDriver: true,
    }).start();
  };

  const handlePressOut = () => {
    Animated.timing(scaleAnim, {
      toValue: 1,
      duration: 150,
      useNativeDriver: true,
    }).start();
  };

  const bgColor = isDisabled
    ? (variant === 'outline' || variant === 'ghost' ? 'transparent' : colors.disabled)
    : v.bg;

  const textColor = isDisabled ? v.textDisabled : v.text;

  const borderColor = isDisabled
    ? (variant === 'outline' ? colors.disabled : 'transparent')
    : v.border;

  return (
    <Animated.View
      style={[
        fullWidth && styles.fullWidth,
        { transform: [{ scale: scaleAnim }] },
      ]}
    >
      <Pressable
        onPress={!isDisabled ? onPress : undefined}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        style={[
          styles.base,
          {
            backgroundColor: bgColor,
            borderColor,
            borderWidth: variant === 'outline' ? 1.5 : 0,
          },
          style,
        ]}
        accessibilityRole="button"
        accessibilityState={{ disabled: isDisabled, busy: loading }}
        accessibilityLabel={accessibilityLabel ?? label}
        accessibilityHint={accessibilityHint}
        {...rest}
      >
        {loading ? (
          <ActivityIndicator
            size="small"
            color={v.spinnerColor}
            accessibilityLabel="Loading"
          />
        ) : (
          <View style={styles.content}>
            {leftIcon && (
              <Ionicons
                name={leftIcon}
                size={18}
                color={textColor}
                style={styles.leftIcon}
              />
            )}
            <Text
              style={[styles.label, { color: textColor }, labelStyle]}
              allowFontScaling
            >
              {label}
            </Text>
            {rightIcon && (
              <Ionicons
                name={rightIcon}
                size={18}
                color={textColor}
                style={styles.rightIcon}
              />
            )}
          </View>
        )}
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  fullWidth: {
    width: '100%',
  },
  base: {
    minHeight: 52,
    borderRadius: radius.md,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    ...typography.subtitle,
    fontWeight: '600',
    textAlign: 'center',
  },
  leftIcon: {
    marginRight: spacing.sm,
  },
  rightIcon: {
    marginLeft: spacing.sm,
  },
});
