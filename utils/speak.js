/**
 * speak — read a short instruction aloud.
 * Web: the browser's built-in speech (no library). Native: no-op until expo-speech is added.
 */
import { Platform } from 'react-native';

export function speak(text) {
  if (!text || Platform.OS !== 'web' || typeof window === 'undefined' || !window.speechSynthesis) return;
  const synth = window.speechSynthesis;
  synth.cancel(); // a new instruction replaces the old one
  const u = new SpeechSynthesisUtterance(text);
  u.lang = 'en-IN';
  u.rate = 0.9; // a little slower, for seniors
  synth.speak(u);
}

export function stopSpeaking() {
  if (Platform.OS === 'web' && typeof window !== 'undefined' && window.speechSynthesis) {
    window.speechSynthesis.cancel();
  }
}
