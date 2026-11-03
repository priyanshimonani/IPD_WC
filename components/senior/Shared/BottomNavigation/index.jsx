/**
 * components/senior/Shared/BottomNavigation/index.jsx
 *
 * Custom Expo Router Bottom Navigation Bar for Senior Tabs.
 * Renders 4 human-centric tabs: Home, Journey, Location, Profile.
 *
 * UPGRADED: Floating pill design with animated active tab highlight.
 * Large icons (28dp), strong label hierarchy, elevation shadow.
 */

import React, { useRef, useEffect } from 'react';
import { View, Text, Pressable, StyleSheet, Animated } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, radius, shadows } from '@/theme';

const TAB_CONFIG = {
  home:     { label: 'Home',     icon: 'home',     iconOutline: 'home-outline'     },
  journey:  { label: 'Journey',  icon: 'compass',  iconOutline: 'compass-outline'  },
  location: { label: 'Location', icon: 'location', iconOutline: 'location-outline' },
  profile:  { label: 'Profile',  icon: 'person',   iconOutline: 'person-outline'   },
  'ble-test': { label: 'BLE Test', icon: 'hardware-chip', iconOutline: 'hardware-chip-outline' },
};

function TabItem({ route, isFocused, onPress, onLongPress }) {
  const config = TAB_CONFIG[route.name] || {
    label: route.name,
    icon: 'ellipse',
    iconOutline: 'ellipse-outline',
  };

  const scaleAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    if (isFocused) {
      Animated.sequence([
        Animated.timing(scaleAnim, { toValue: 0.88, duration: 90, useNativeDriver: true }),
        Animated.spring(scaleAnim, { toValue: 1, tension: 140, friction: 8, useNativeDriver: true }),
      ]).start();
    }
  }, [isFocused, scaleAnim]);

  return (
    <Pressable
      onPress={onPress}
      onLongPress={onLongPress}
      style={styles.tabItem}
      accessibilityRole="tab"
      accessibilityState={isFocused ? { selected: true } : {}}
      accessibilityLabel={`${config.label} tab`}
    >
      <Animated.View
        style={[
          styles.iconPill,
          isFocused && styles.iconPillActive,
          { transform: [{ scale: scaleAnim }] },
        ]}
      >
        <Ionicons
          name={isFocused ? config.icon : config.iconOutline}
          size={26}
          color={isFocused ? colors.primaryBlue : colors.textSecondary}
        />
      </Animated.View>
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
}

export default function BottomNavigation({ state, descriptors, navigation }) {
  const insets = useSafeAreaInsets();

  if (state.routes[state.index]?.name === 'sos') return null;

  const visibleRoutes = state.routes.filter(
    (route) =>
      TAB_CONFIG[route.name] &&
      descriptors[route.key]?.options?.href !== null
  );

  return (
    <View style={styles.outerWrap}>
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
            navigation.emit({ type: 'tabLongPress', target: route.key });
          };

          return (
            <TabItem
              key={route.key}
              route={route}
              isFocused={isFocused}
              onPress={onPress}
              onLongPress={onLongPress}
            />
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  outerWrap: {
    backgroundColor: 'transparent',
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.xs,
  },
  barContainer: {
    flexDirection: 'row',
    backgroundColor: colors.surface,
    borderRadius: radius.xl,
    paddingTop: spacing.sm,
    paddingHorizontal: spacing.sm,
    ...shadows.lg,
    borderWidth: 1,
    borderColor: colors.divider,
  },
  tabItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 56,
    paddingVertical: spacing.xs,
  },
  iconPill: {
    width: 52,
    height: 36,
    borderRadius: radius.lg,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 3,
  },
  iconPillActive: {
    backgroundColor: colors.primaryBlueLight,
  },
  tabLabel: {
    fontSize: 11,
    fontWeight: '600',
    color: colors.textSecondary,
    letterSpacing: 0.2,
  },
  tabLabelActive: {
    fontWeight: '800',
    color: colors.primaryBlue,
  },
});
