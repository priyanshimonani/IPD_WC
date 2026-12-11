/**
 * components/caretaker/Shared/BottomNavigation/index.jsx
 *
 * Caregiver Command Center Bottom Navigation.
 * 5 tabs: Dashboard, Senior, Location, Alerts, Profile.
 * Floating pill design, consistent with senior experience.
 */

import React, { useRef, useEffect } from 'react';
import { View, Text, Pressable, StyleSheet, Animated } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, radius, shadows } from '@/theme';
import { useAlertStore } from '@/store';

const TAB_CONFIG = {
  dashboard:   { label: 'Dashboard', icon: 'grid',      iconOutline: 'grid-outline'      },
  location:    { label: 'Location',  icon: 'location',  iconOutline: 'location-outline'  },
  alerts:      { label: 'Alerts',    icon: 'warning',   iconOutline: 'warning-outline'   },
  linkedUsers: { label: 'Senior',    icon: 'person',    iconOutline: 'person-outline'    },
  profile:     { label: 'Profile',   icon: 'settings',  iconOutline: 'settings-outline'  },
};

const TAB_KEYS = Object.keys(TAB_CONFIG);

function TabItem({ route, isFocused, onPress, onLongPress, badge }) {
  const config = TAB_CONFIG[route.name] || {
    label: route.name, icon: 'ellipse', iconOutline: 'ellipse-outline',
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
          size={24}
          color={isFocused ? colors.primaryBlue : colors.textSecondary}
        />
        {badge > 0 && (
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{badge > 9 ? '9+' : badge}</Text>
          </View>
        )}
      </Animated.View>
      <Text style={[styles.tabLabel, isFocused && styles.tabLabelActive]}>
        {config.label}
      </Text>
    </Pressable>
  );
}

export default function CaretakerBottomNavigation({ state, descriptors, navigation }) {
  const insets = useSafeAreaInsets();
  const getActiveAlerts = useAlertStore((s) => s.getActiveAlerts);
  const alertCount = getActiveAlerts().length;

  return (
    <View style={styles.outerWrap}>
      <View
        style={[styles.barContainer, { paddingBottom: Math.max(insets.bottom, spacing.sm) }]}
        accessibilityRole="tablist"
      >
        {[...state.routes]
          .filter((r) => TAB_CONFIG[r.name])
          .sort((a, b) => TAB_KEYS.indexOf(a.name) - TAB_KEYS.indexOf(b.name))
          .map((route) => {
          if (!TAB_CONFIG[route.name]) return null;
          const index = state.routes.indexOf(route);
          const isFocused = state.index === index;
          const badge = route.name === 'alerts' ? alertCount : 0;

          const onPress = () => {
            const event = navigation.emit({ type: 'tabPress', target: route.key, canPreventDefault: true });
            if (!isFocused && !event.defaultPrevented) {
              navigation.navigate(route.name, route.params);
            }
          };

          return (
            <TabItem
              key={route.key}
              route={route}
              isFocused={isFocused}
              onPress={onPress}
              onLongPress={() => navigation.emit({ type: 'tabLongPress', target: route.key })}
              badge={badge}
            />
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  outerWrap: { backgroundColor: 'transparent', paddingHorizontal: spacing.md, paddingBottom: spacing.xs },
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
  tabItem: { flex: 1, alignItems: 'center', justifyContent: 'center', minHeight: 56, paddingVertical: spacing.xs },
  iconPill: { width: 50, height: 34, borderRadius: radius.lg, alignItems: 'center', justifyContent: 'center', marginBottom: 3 },
  iconPillActive: { backgroundColor: colors.primaryBlueLight },
  tabLabel: { fontSize: 10, fontWeight: '600', color: colors.textSecondary, letterSpacing: 0.2 },
  tabLabelActive: { fontWeight: '800', color: colors.primaryBlue },
  badge: {
    position: 'absolute', top: -3, right: -3,
    minWidth: 16, height: 16, borderRadius: 8,
    backgroundColor: colors.error,
    justifyContent: 'center', alignItems: 'center',
    paddingHorizontal: 3,
    borderWidth: 1.5, borderColor: colors.surface,
  },
  badgeText: { color: '#fff', fontSize: 9, fontWeight: '800' },
});
