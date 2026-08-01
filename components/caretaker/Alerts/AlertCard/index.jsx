/**
 * components/caretaker/Alerts/AlertCard/index.jsx
 *
 * Single alert card for the Caregiver Alerts screen.
 * Color-coded by priority. Resolve and Dismiss actions.
 */

import React from 'react';
import { View, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, radius, shadows } from '@/theme';
import { Title, Body, Label, Caption } from '@/components/typography';

const TYPE_CONFIG = {
  sos:                { icon: 'alert-circle',     label: 'SOS',              color: colors.error   },
  missed_medication:  { icon: 'medkit',           label: 'Missed Medication', color: colors.warning },
  low_battery:        { icon: 'battery-dead',     label: 'Low Battery',       color: colors.warning },
  abnormal_heart_rate:{ icon: 'pulse',            label: 'Heart Rate Alert',  color: colors.error   },
  out_of_zone:        { icon: 'location',         label: 'Safe Zone Alert',   color: colors.warning },
  fall_detection:     { icon: 'body',             label: 'Fall Detected',     color: colors.error   },
};

const PRIORITY_COLOR = {
  critical: colors.error,
  high:     colors.warning,
  normal:   colors.primaryBlue,
};

function formatTimestamp(ts) {
  const d = new Date(ts);
  return d.toLocaleString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
}

export default function AlertCard({ alert, onResolve, onDismiss, onViewDetails, style }) {
  const config = TYPE_CONFIG[alert.type] || { icon: 'notifications', label: 'Alert', color: colors.primaryBlue };
  const priorityColor = PRIORITY_COLOR[alert.priority] || colors.primaryBlue;

  return (
    <Pressable
      style={({ pressed }) => [
        styles.card,
        { borderLeftColor: priorityColor },
        alert.isResolved && styles.cardResolved,
        pressed && styles.cardPressed,
        style,
      ]}
      onPress={() => onViewDetails?.(alert)}
      accessibilityRole="button"
      accessibilityLabel={`${config.label} alert: ${alert.title}`}
    >
      {/* Left icon */}
      <View style={[styles.iconWrap, { backgroundColor: `${config.color}15` }]}>
        <Ionicons name={config.icon} size={22} color={config.color} />
      </View>

      {/* Content */}
      <View style={styles.content}>
        <View style={styles.topRow}>
          <View style={[styles.typeBadge, { backgroundColor: `${config.color}18` }]}>
            <Caption style={[styles.typeBadgeText, { color: config.color }]}>
              {config.label}
            </Caption>
          </View>
          {alert.isResolved && (
            <View style={styles.resolvedBadge}>
              <Caption style={styles.resolvedText}>Resolved</Caption>
            </View>
          )}
          <Caption style={styles.timestamp} color={colors.textSecondary}>
            {formatTimestamp(alert.timestamp)}
          </Caption>
        </View>
        <Title style={styles.alertTitle}>{alert.title}</Title>
        <Body style={styles.alertDesc} color={colors.textSecondary} numberOfLines={2}>
          {alert.description}
        </Body>

        {!alert.isResolved && (
          <View style={styles.actionsRow}>
            <Pressable
              style={({ pressed }) => [styles.actionBtn, styles.resolveBtn, pressed && { opacity: 0.7 }]}
              onPress={() => onResolve?.(alert.id)}
            >
              <Ionicons name="checkmark-circle-outline" size={15} color={colors.success} />
              <Label style={[styles.actionText, { color: colors.success }]}>Resolve</Label>
            </Pressable>
            <Pressable
              style={({ pressed }) => [styles.actionBtn, pressed && { opacity: 0.7 }]}
              onPress={() => onDismiss?.(alert.id)}
            >
              <Ionicons name="close-circle-outline" size={15} color={colors.textSecondary} />
              <Label style={styles.actionText}>Dismiss</Label>
            </Pressable>
          </View>
        )}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row', alignItems: 'flex-start',
    backgroundColor: colors.surface, borderRadius: radius.xl,
    padding: spacing.md, marginBottom: spacing.sm,
    borderWidth: 1, borderColor: colors.divider,
    borderLeftWidth: 4, ...shadows.sm,
  },
  cardResolved: { opacity: 0.65 },
  cardPressed: { opacity: 0.88 },
  iconWrap: {
    width: 44, height: 44, borderRadius: 22,
    justifyContent: 'center', alignItems: 'center',
    marginRight: spacing.md, flexShrink: 0,
  },
  content: { flex: 1 },
  topRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs, marginBottom: spacing.xs, flexWrap: 'wrap' },
  typeBadge: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: radius.full },
  typeBadgeText: { fontSize: 10, fontWeight: '800', textTransform: 'uppercase', letterSpacing: 0.5 },
  resolvedBadge: { backgroundColor: colors.successLight, paddingHorizontal: 8, paddingVertical: 3, borderRadius: radius.full },
  resolvedText: { color: colors.success, fontSize: 10, fontWeight: '800' },
  timestamp: { fontSize: 11, marginLeft: 'auto' },
  alertTitle: { fontSize: 15, fontWeight: '800', marginBottom: 3 },
  alertDesc: { fontSize: 13, lineHeight: 19, marginBottom: spacing.sm },
  actionsRow: { flexDirection: 'row', gap: spacing.sm },
  actionBtn: {
    flexDirection: 'row', alignItems: 'center', gap: 4,
    paddingHorizontal: spacing.sm, paddingVertical: 5,
    borderRadius: radius.full, borderWidth: 1, borderColor: colors.divider,
    backgroundColor: colors.background,
  },
  resolveBtn: { borderColor: `${colors.success}40`, backgroundColor: colors.successLight },
  actionText: { fontSize: 12, fontWeight: '700', color: colors.textSecondary },
});
