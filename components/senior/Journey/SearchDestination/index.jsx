/**
 * components/senior/Journey/SearchDestination/index.jsx
 *
 * Large, senior-accessible destination search bar for the Journey screen.
 * Supports mock search results — filters saved destinations by name/address.
 * Clears to show all saved places when empty.
 *
 * Future integration: replace mock filter with Google Places Autocomplete API.
 */

import React, { useState } from 'react';
import { View, TextInput, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, radius, shadows } from '@/theme';
import { Body, Caption } from '@/components/typography';

function SearchResult({ title, address, onPress }) {
  return (
    <Pressable
      style={({ pressed }) => [styles.result, pressed && styles.resultPressed]}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`Navigate to ${title}`}
    >
      <View style={styles.resultIcon}>
        <Ionicons name="location-outline" size={18} color={colors.primaryBlue} />
      </View>
      <View style={styles.resultText}>
        <Body style={styles.resultTitle}>{title}</Body>
        <Caption style={styles.resultAddress} color={colors.textSecondary}>
          {address}
        </Caption>
      </View>
      <Ionicons name="chevron-forward" size={18} color={colors.textSecondary} />
    </Pressable>
  );
}

export default function SearchDestination({
  destinations = [],
  onSelectDestination,
  style,
}) {
  const [query, setQuery] = useState('');

  const results = query.trim().length > 0
    ? destinations.filter(
        (d) =>
          d.title.toLowerCase().includes(query.toLowerCase()) ||
          d.address.toLowerCase().includes(query.toLowerCase())
      )
    : [];

  const showResults = query.trim().length > 0;

  return (
    <View style={[styles.wrapper, style]}>
      {/* Search Input */}
      <View style={styles.inputRow}>
        <Ionicons
          name="search"
          size={22}
          color={colors.textSecondary}
          style={styles.searchIcon}
        />
        <TextInput
          style={styles.input}
          placeholder="Search a place..."
          placeholderTextColor={colors.textSecondary}
          value={query}
          onChangeText={setQuery}
          returnKeyType="search"
          clearButtonMode="while-editing"
          accessibilityLabel="Search for a destination"
        />
        {query.length > 0 && (
          <Pressable
            onPress={() => setQuery('')}
            style={styles.clearBtn}
            hitSlop={8}
            accessibilityLabel="Clear search"
          >
            <Ionicons name="close-circle" size={20} color={colors.textSecondary} />
          </Pressable>
        )}
      </View>

      {/* Results dropdown */}
      {showResults && (
        <View style={styles.results}>
          {results.length > 0 ? (
            results.map((dest) => (
              <SearchResult
                key={dest.id}
                title={dest.title}
                address={dest.address}
                onPress={() => {
                  setQuery('');
                  onSelectDestination?.(dest);
                }}
              />
            ))
          ) : (
            <View style={styles.noResult}>
              <Ionicons
                name="search-outline"
                size={28}
                color={colors.textSecondary}
              />
              <Caption style={styles.noResultText} color={colors.textSecondary}>
                No places found for "{query}"
              </Caption>
            </View>
          )}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: spacing.md,
    zIndex: 10,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderWidth: 1.5,
    borderColor: colors.divider,
    ...shadows.sm,
  },
  searchIcon: {
    marginRight: spacing.sm,
  },
  input: {
    flex: 1,
    fontSize: 18,
    fontWeight: '500',
    color: colors.textPrimary,
    paddingVertical: spacing.sm,
  },
  clearBtn: {
    marginLeft: spacing.sm,
    padding: 4,
  },
  results: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    marginTop: 4,
    borderWidth: 1,
    borderColor: colors.divider,
    overflow: 'hidden',
    ...shadows.md,
  },
  result: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.divider,
  },
  resultPressed: {
    backgroundColor: colors.primaryBlueLight,
  },
  resultIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.primaryBlueLight,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.md,
  },
  resultText: {
    flex: 1,
  },
  resultTitle: {
    fontWeight: '700',
    fontSize: 16,
    color: colors.textPrimary,
  },
  resultAddress: {
    fontSize: 13,
    marginTop: 1,
  },
  noResult: {
    alignItems: 'center',
    padding: spacing.xl,
    gap: spacing.sm,
  },
  noResultText: {
    fontSize: 14,
    textAlign: 'center',
  },
});
