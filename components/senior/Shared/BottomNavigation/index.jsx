/**
 * app/(senior)/components/Shared/BottomNavigation/index.jsx
 *
 * Custom Expo Router Bottom Navigation Bar for Senior Tabs.
 * Renders 4 human-centric tabs:
 *   - Home (home)
 *   - Journey (journey)  — renamed from navigation
 *   - Location (location)
 *   - Profile (profile)
 *
 * Designed for senior accessibility: minimum 48dp touch targets,
 * high-contrast active pill highlight, and clear text labels below icons.
 */

import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, radius, shadows } from '@/theme';

const TAB_CONFIG = {
  home: { label: 'Home', icon: 'home', iconOutline: 'home-outline' },
  journey: { label: 'Journey', icon: 'compass', iconOutline: 'compass-outline' },
  location: { label: 'Location', icon: 'location', iconOutline: 'location-outline' },
  profile: { label: 'Profile', icon: 'person', iconOutline: 'person-outline' },
};

export default function BottomNavigation({ state, descriptors, navigation }) {
  const insets = useSafeAreaInsets();

  // Only render tabs that are in TAB_CONFIG and not hidden
  const visibleRoutes = state.routes.filter(
    (route) =>
      TAB_CONFIG[route.name] &&
      descriptors[route.key]?.options?.href !== null
  );

  return (
    <View
      style={[
        styles.barContainer,
        { paddingBottom: Math.max(insets.bottom, spacing.sm) },
      ]}
      accessibilityRole="tablist"
    >
      {visibleRoutes.map((route) => {
        const index = state.routes.indexOf(route);
        const isFocused = state.index === index;
        const config = TAB_CONFIG[route.name] || {
          label: route.name,
          icon: 'ellipse',
          iconOutline: 'ellipse-outline',
        };

        const onPress = () => {
          const event = navigation.emit({
            type: 'tabPress',
            target: route.key,
            canPreventDefault: true,
          });

          if (!isFocused && !event.defaultPrevented) {
            navigation.navigate(route.name, route.params);
          }
        };

        const onLongPress = () => {
          navigation.emit({
            type: 'tabLongPress',
            target: route.key,
          });
        };

        return (
          <Pressable
            key={route.key}
            onPress={onPress}
            onLongPress={onLongPress}
            style={styles.tabItem}
            accessibilityRole="tab"
            accessibilityState={isFocused ? { selected: true } : {}}
            accessibilityLabel={`${config.label} tab`}
          >
            <View
              style={[
                styles.iconPill,
                isFocused && styles.iconPillActive,
              ]}
            >
              <Ionicons
                name={isFocused ? config.icon : config.iconOutline}
                size={24}
                color={isFocused ? colors.primaryBlue : colors.textSecondary}
              />
            </View>
            <Text
              style={[
                styles.tabLabel,
                isFocused && styles.tabLabelActive,
              ]}
            >
              {config.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  barContainer: {
    flexDirection: 'row',
    backgroundColor: colors.surface,
    borderTopWidth: 1,
    borderTopColor: colors.divider,
    paddingTop: spacing.xs,
    ...shadows.md,
    elevation: 12,
  },
  tabItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 52, // 48dp+ accessible target
  },
  iconPill: {
    width: 56,
    height: 32,
    borderRadius: radius.full,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4,
  },
  iconPillActive: {
    backgroundColor: colors.primaryBlueLight,
  },
  tabLabel: {
    fontSize: 12,
    fontWeight: '500',
    color: colors.textSecondary,
  },
  tabLabelActive: {
    fontWeight: '700',
    color: colors.primaryBlue,
  },
});
