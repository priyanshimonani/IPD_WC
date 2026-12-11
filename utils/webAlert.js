/**
 * utils/webAlert.js — makes Alert.alert work in the web build.
 *
 * react-native-web ships Alert.alert as an empty function, so every confirm dialog
 * (logout, delete medication, SOS actions...) silently did nothing in the browser.
 * On web this maps it to the browser's own dialogs:
 *   - 0–1 buttons: window.alert, then the button's onPress
 *   - 2+ buttons:  window.confirm; OK runs the last non-cancel button, Cancel runs the cancel button
 * Native builds are untouched.
 */

import { Alert, Platform } from 'react-native';

if (Platform.OS === 'web' && typeof window !== 'undefined') {
  Alert.alert = (title, message, buttons) => {
    const text = [title, message].filter(Boolean).join('\n\n');
    const list = Array.isArray(buttons) ? buttons : [];

    if (list.length <= 1) {
      window.alert(text);
      list[0]?.onPress?.();
      return;
    }

    const cancel = list.find((b) => b.style === 'cancel');
    const actions = list.filter((b) => b !== cancel);
    const confirmed = window.confirm(text);
    if (confirmed) actions[actions.length - 1]?.onPress?.();
    else cancel?.onPress?.();
  };
}
