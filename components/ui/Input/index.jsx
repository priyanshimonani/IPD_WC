/**
 * components/ui/Input/index.jsx
 *
 * Reusable text input with label, helper text, error/success states,
 * and a horizontal shake animation when an error is set.
 *
 * Props:
 *   label         — Field label shown above input
 *   placeholder   — Placeholder text
 *   value         — Controlled value
 *   onChangeText  — Change handler
 *   error         — Error message string (triggers shake + red border)
 *   success       — Success message string (green border + check icon)
 *   helperText    — Neutral helper text below input
 *   style         — Container style override
 *   inputStyle    — TextInput style override
 *   ...rest       — Forwarded to TextInput
 */

import React, { useRef, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  Animated,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, radius, typography } from '../../../theme';

export default function Input({
  label,
  placeholder,
  value,
  onChangeText,
  error,
  success,
  helperText,
  style,
  inputStyle,
  accessibilityLabel,
  accessibilityHint,
  rightElement,
  ...rest
}) {
  const shakeAnim = useRef(new Animated.Value(0)).current;
  const prevError = useRef(error);

  // Shake when a new error appears
  useEffect(() => {
    if (error && error !== prevError.current) {
      Animated.sequence([
        Animated.timing(shakeAnim, { toValue: 8, duration: 50, useNativeDriver: true }),
        Animated.timing(shakeAnim, { toValue: -8, duration: 50, useNativeDriver: true }),
        Animated.timing(shakeAnim, { toValue: 6, duration: 50, useNativeDriver: true }),
        Animated.timing(shakeAnim, { toValue: -6, duration: 50, useNativeDriver: true }),
        Animated.timing(shakeAnim, { toValue: 0, duration: 50, useNativeDriver: true }),
      ]).start();
    }
    prevError.current = error;
  }, [error, shakeAnim]);

  const borderColor = error
    ? colors.error
    : success
    ? colors.primaryTeal
    : colors.divider;

  const borderWidth = error || success ? 1.5 : 1;

  const helperColor = error
    ? colors.error
    : success
    ? colors.primaryTeal
    : colors.textSecondary;

  const helperMessage = error ?? success ?? helperText;

  return (
    <View style={[styles.container, style]}>
      {label && (
        <Text style={styles.label} allowFontScaling>
          {label}
        </Text>
      )}
      <Animated.View
        style={[
          styles.inputWrapper,
          { borderColor, borderWidth },
          { transform: [{ translateX: shakeAnim }] },
        ]}
      >
        <TextInput
          style={[styles.input, inputStyle]}
          placeholder={placeholder}
          placeholderTextColor={colors.disabled}
          value={value}
          onChangeText={onChangeText}
          accessibilityLabel={accessibilityLabel ?? label}
          accessibilityHint={accessibilityHint ?? helperText}
          accessibilityState={{ invalid: !!error }}
          allowFontScaling
          {...rest}
        />
        {success && !error && (
          <Ionicons
            name="checkmark-circle"
            size={20}
            color={colors.primaryTeal}
            style={styles.statusIcon}
          />
        )}
        {rightElement && rightElement}
      </Animated.View>
      {helperMessage ? (
        <Text
          style={[styles.helperText, { color: helperColor }]}
          allowFontScaling
          accessibilityLiveRegion="polite"
        >
          {helperMessage}
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: spacing.md,
  },
  label: {
    ...typography.label,
    color: colors.textPrimary,
    marginBottom: spacing.xs + 2,
    letterSpacing: 0.3,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: radius.sm,
    borderWidth: 1,
    borderColor: colors.divider,
    paddingHorizontal: spacing.md,
    minHeight: 52,
  },
  input: {
    flex: 1,
    ...typography.body,
    color: colors.textPrimary,
    paddingVertical: spacing.sm,
  },
  statusIcon: {
    marginLeft: spacing.sm,
  },
  helperText: {
    ...typography.caption,
    marginTop: spacing.xs,
    marginLeft: 2,
  },
});
