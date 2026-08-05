/**
 * app/(senior)/components/SOS/SOSModal/index.jsx
 *
 * Dedicated SOS Confirmation Countdown UI for WearCare Senior Experience.
 * Shows a high-contrast 5-second visual countdown with an immediate
 * "Cancel Alert" CTA to prevent accidental emergency triggers.
 */

import React, { useState, useEffect } from 'react';
import { View, StyleSheet, Modal, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, radius, shadows } from '@/theme';
import { Title, Subtitle, Body, Label } from '@/components/typography';
import { useConnectionStore } from '@/store';
import { Button } from '@/components/ui';

export default function SOSModal({
  visible = false,
  initialCount = 5,
  onConfirm,
  onCancel,
  style,
}) {
  const connectedCaregivers = useConnectionStore((s) => s.connectedCaregivers);
  const caregiverName = connectedCaregivers.length > 0 ? connectedCaregivers[0].caregiver_name.split(' ')[0] : 'your caregiver';
  const [countdown, setCountdown] = useState(initialCount);

  useEffect(() => {
    if (!visible) {
      setCountdown(initialCount);
      return;
    }

    if (countdown <= 0) {
      if (onConfirm) onConfirm();
      return;
    }

    const timer = setTimeout(() => {
      setCountdown((prev) => prev - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [visible, countdown, initialCount, onConfirm]);

  if (!visible) return null;

  return (
    <Modal
      transparent
      animationType="fade"
      visible={visible}
      onRequestClose={onCancel}
    >
      <View style={styles.overlay}>
        <View style={[styles.card, style]}>
          <View style={styles.pulseCircle}>
            <Ionicons name="warning" size={48} color={colors.surface} />
          </View>

          <Label style={styles.alertLabel}>Emergency Alert</Label>
          <Title style={styles.title}>Notifying {caregiverName}...</Title>
          <Subtitle style={styles.subtitle}>
            Emergency assistance will be dispatched if not canceled.
          </Subtitle>

          <View style={styles.countdownBox}>
            <Title style={styles.countdownNum}>{countdown}</Title>
            <Body style={styles.countdownText}>seconds to cancel</Body>
          </View>

          <View style={styles.actionsWrap}>
            <Button
              label="CANCEL EMERGENCY ALERT"
              onPress={onCancel}
              variant="outline"
              fullWidth
            />
            <Pressable
              onPress={onConfirm}
              style={styles.confirmNowBtn}
              accessibilityLabel="Send emergency alert immediately"
            >
              <Label style={styles.confirmNowText}>
                Send Alert Immediately
              </Label>
            </Pressable>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.75)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.lg,
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.xl,
    padding: spacing.xl,
    alignItems: 'center',
    width: '100%',
    maxWidth: 400,
    borderWidth: 3,
    borderColor: colors.error,
    ...shadows.lg,
  },
  pulseCircle: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: colors.error,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  alertLabel: {
    color: colors.error,
    textTransform: 'uppercase',
    letterSpacing: 1,
    fontWeight: '800',
    marginBottom: 4,
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    textAlign: 'center',
    marginBottom: spacing.xs,
  },
  subtitle: {
    fontSize: 14,
    textAlign: 'center',
    color: colors.textSecondary,
    marginBottom: spacing.lg,
  },
  countdownBox: {
    backgroundColor: `${colors.error}15`,
    paddingVertical: spacing.lg,
    paddingHorizontal: spacing.xl,
    borderRadius: radius.lg,
    alignItems: 'center',
    marginBottom: spacing.xl,
    width: '100%',
  },
  countdownNum: {
    fontSize: 48,
    fontWeight: '900',
    color: colors.error,
    lineHeight: 52,
  },
  countdownText: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.error,
  },
  actionsWrap: {
    width: '100%',
  },
  confirmNowBtn: {
    alignItems: 'center',
    paddingVertical: spacing.md,
    marginTop: spacing.sm,
  },
  confirmNowText: {
    color: colors.error,
    fontWeight: '700',
    fontSize: 13,
  },
});
