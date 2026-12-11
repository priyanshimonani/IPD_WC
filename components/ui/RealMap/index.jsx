/**
 * components/ui/RealMap/index.jsx — real map for the phone build (WebView).
 * The web build uses index.web.jsx instead. See buildMapHtml.js for the options.
 */

import React, { useMemo } from 'react';
import { View, StyleSheet } from 'react-native';
import { WebView } from 'react-native-webview';
import { buildMapHtml } from './buildMapHtml';

export default function RealMap({ style, accessibilityLabel, ...options }) {
  const html = useMemo(() => buildMapHtml(options), [JSON.stringify(options)]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <View
      style={[styles.fill, style]}
      accessibilityLabel={accessibilityLabel}
      pointerEvents={options.interactive ? 'auto' : 'none'}
    >
      <WebView
        originWhitelist={['*']}
        source={{ html, baseUrl: 'https://localhost' }}
        scrollEnabled={false}
        style={styles.web}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  fill: { ...StyleSheet.absoluteFillObject },
  web: { flex: 1, backgroundColor: 'transparent' },
});
