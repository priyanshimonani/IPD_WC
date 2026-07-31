/**
 * components/ui/PasswordInput/index.jsx
 *
 * Secure text entry with show/hide toggle.
 * Built on the Input component — inherits all Input props.
 *
 * The eye icon toggles with a smooth opacity animation.
 *
 * Props: same as Input, plus:
 *   (no extra required props — secure by default)
 */

import React, { useState, useRef } from 'react';
import { Animated, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Input from '@/components/ui/Input';
import { colors, spacing } from '@/theme';

export default function PasswordInput({
  label = 'Password',
  placeholder = 'Enter your password',
  accessibilityLabel,
  ...rest
}) {
  const [isVisible, setIsVisible] = useState(false);
  const opacityAnim = useRef(new Animated.Value(1)).current;

  const toggleVisibility = () => {
    Animated.sequence([
      Animated.timing(opacityAnim, { toValue: 0.3, duration: 80, useNativeDriver: true }),
      Animated.timing(opacityAnim, { toValue: 1, duration: 120, useNativeDriver: true }),
    ]).start(() => {
      setIsVisible((prev) => !prev);
    });
  };

  const eyeIcon = isVisible ? 'eye-off' : 'eye';
  const eyeLabel = isVisible ? 'Hide password' : 'Show password';

  return (
    <Input
      label={label}
      placeholder={placeholder}
      secureTextEntry={!isVisible}
      autoCapitalize="none"
      autoCorrect={false}
      textContentType="password"
      accessibilityLabel={accessibilityLabel ?? label}
      rightElement={
        <Pressable
          onPress={toggleVisibility}
          style={styles.toggleButton}
          accessibilityRole="button"
          accessibilityLabel={eyeLabel}
          hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
        >
          <Animated.View style={{ opacity: opacityAnim }}>
            <Ionicons name={eyeIcon} size={20} color={colors.textSecondary} />
          </Animated.View>
        </Pressable>
      }
      {...rest}
    />
  );
}

const styles = StyleSheet.create({
  toggleButton: {
    marginLeft: spacing.sm,
    padding: spacing.xs,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
