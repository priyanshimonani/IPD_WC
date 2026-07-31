/**
 * components/auth/RoleCard/index.jsx
 *
 * Large pressable card for role selection (Senior Citizen / Caretaker).
 * Selected state: blue border + elevated shadow + subtle scale animation.
 *
 * Props:
 *   icon        — Ionicons icon name
 *   title       — Card title (e.g. "Senior Citizen")
 *   description — Supporting description text
 *   selected    — Whether this card is currently selected
 *   onPress     — Selection callback
 */

import React, { useRef, useEffect } from 'react';
import { Pressable, View, Text, StyleSheet, Animated } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, radius, shadows, typography } from '../../../theme';

export default function RoleCard({
  icon,
  title,
  description,
  selected = false,
  onPress,
}) {
  const scaleAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.spring(scaleAnim, {
      toValue: selected ? 1.02 : 1,
      damping: 18,
      stiffness: 200,
      mass: 0.8,
      useNativeDriver: true,
    }).start();
  }, [selected, scaleAnim]);

  return (
    <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
      <Pressable
        style={[
          styles.card,
          selected ? styles.cardSelected : styles.cardDefault,
        ]}
        onPress={onPress}
        accessibilityRole="radio"
        accessibilityState={{ selected }}
        accessibilityLabel={`${title}: ${description}`}
      >
        {/* Icon Badge */}
        <View
          style={[
            styles.iconBadge,
            {
              backgroundColor: selected
                ? colors.primaryBlueLight
                : colors.background,
            },
          ]}
        >
          <Ionicons
            name={icon}
            size={28}
            color={selected ? colors.primaryBlue : colors.textSecondary}
          />
        </View>

        {/* Text Content */}
        <View style={styles.textContent}>
          <Text style={[styles.title, selected && styles.titleSelected]} allowFontScaling>
            {title}
          </Text>
          <Text style={styles.description} allowFontScaling>
            {description}
          </Text>
        </View>

        {/* Selection Indicator */}
        <View
          style={[
            styles.radio,
            selected ? styles.radioSelected : styles.radioDefault,
          ]}
        >
          {selected && (
            <View style={styles.radioDot} />
          )}
        </View>
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.lg,
    borderWidth: 1.5,
  },
  cardDefault: {
    borderColor: colors.divider,
    ...shadows.sm,
  },
  cardSelected: {
    borderColor: colors.primaryBlue,
    ...shadows.lg,
  },
  iconBadge: {
    width: 56,
    height: 56,
    borderRadius: radius.md,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.md,
  },
  textContent: {
    flex: 1,
    marginRight: spacing.sm,
  },
  title: {
    ...typography.subtitle,
    color: colors.textSecondary,
    marginBottom: spacing.xs,
  },
  titleSelected: {
    color: colors.textPrimary,
    fontWeight: '700',
  },
  description: {
    ...typography.caption,
    color: colors.textSecondary,
    lineHeight: 18,
  },
  radio: {
    width: 22,
    height: 22,
    borderRadius: radius.full,
    borderWidth: 2,
    justifyContent: 'center',
    alignItems: 'center',
  },
  radioDefault: {
    borderColor: colors.disabled,
  },
  radioSelected: {
    borderColor: colors.primaryBlue,
  },
  radioDot: {
    width: 10,
    height: 10,
    borderRadius: radius.full,
    backgroundColor: colors.primaryBlue,
  },
});
