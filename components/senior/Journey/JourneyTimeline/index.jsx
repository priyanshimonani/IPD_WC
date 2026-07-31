/**
 * app/(senior)/components/Journey/JourneyTimeline/index.jsx
 *
 * Vertical timeline component showing today's journey events
 * (e.g., Morning Medication -> Cardiology Appointment -> Return Home).
 */

import React from 'react';
import { View, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, radius } from '@/theme';
import { Body, Caption, Subtitle } from '@/components/typography';

function TimelineRow({
  time,
  title,
  subtitle,
  status = 'upcoming', // 'completed' | 'current' | 'upcoming'
  isLast = false,
  onPress,
}) {
  const isCompleted = status === 'completed';
  const isCurrent = status === 'current';

  const dotColor = isCompleted
    ? colors.primaryTeal
    : isCurrent
    ? colors.primaryBlue
    : colors.disabled;

  return (
    <Pressable
      onPress={onPress}
      style={styles.row}
      accessibilityRole="button"
      accessibilityLabel={`${time}: ${title}. Status: ${status}`}
    >
      <View style={styles.timeColumn}>
        <Caption style={[styles.timeText, isCurrent && styles.timeCurrent]}>
          {time}
        </Caption>
      </View>

      <View style={styles.lineColumn}>
        <View style={[styles.dot, { backgroundColor: dotColor }]}>
          {isCompleted && (
            <Ionicons name="checkmark" size={10} color={colors.surface} />
          )}
        </View>
        {!isLast && <View style={styles.line} />}
      </View>

      <View style={styles.contentColumn}>
        <Subtitle
          style={[
            styles.titleText,
            isCurrent && styles.titleCurrent,
            isCompleted && styles.titleCompleted,
          ]}
        >
          {title}
        </Subtitle>
        {subtitle ? (
          <Body style={styles.subtitleText} color={colors.textSecondary}>
            {subtitle}
          </Body>
        ) : null}
      </View>
    </Pressable>
  );
}

export default function JourneyTimeline({ items = [], onStepPress, style }) {
  if (!items || items.length === 0) {
    return null;
  }

  return (
    <View style={[styles.container, style]}>
      {items.map((item, index) => (
        <TimelineRow
          key={item.id || index}
          time={item.time}
          title={item.title}
          subtitle={item.subtitle}
          status={item.status}
          isLast={index === items.length - 1}
          onPress={() => onStepPress && onStepPress(item)}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingVertical: spacing.xs,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    minHeight: 52,
  },
  timeColumn: {
    width: 68,
    paddingRight: spacing.sm,
    paddingTop: 2,
  },
  timeText: {
    fontSize: 12,
    color: colors.textSecondary,
    fontWeight: '500',
  },
  timeCurrent: {
    color: colors.primaryBlue,
    fontWeight: '700',
  },
  lineColumn: {
    width: 24,
    alignItems: 'center',
  },
  dot: {
    width: 16,
    height: 16,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 2,
  },
  line: {
    width: 2,
    flex: 1,
    backgroundColor: colors.divider,
    marginVertical: 4,
  },
  contentColumn: {
    flex: 1,
    paddingLeft: spacing.sm,
    paddingBottom: spacing.md,
  },
  titleText: {
    fontSize: 15,
    fontWeight: '600',
    lineHeight: 20,
  },
  titleCurrent: {
    fontWeight: '700',
    color: colors.primaryBlue,
  },
  titleCompleted: {
    color: colors.textSecondary,
    textDecorationLine: 'line-through',
  },
  subtitleText: {
    fontSize: 13,
    marginTop: 2,
  },
});
