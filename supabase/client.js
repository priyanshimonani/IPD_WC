/**
 * supabase/client.js – Supabase Client Initialization
 *
 * Initializes and exports the singleton Supabase client instance.
 * Uses AsyncStorage for session persistence in React Native.
 *
 * Environment variables (set in .env, prefixed with EXPO_PUBLIC_):
 *   EXPO_PUBLIC_SUPABASE_URL      – Your Supabase project URL
 *   EXPO_PUBLIC_SUPABASE_ANON_KEY – Your Supabase anon (public) key
 *
 * Usage:
 *   import { supabase } from '@/supabase/client';
 */

import AsyncStorage from '@react-native-async-storage/async-storage';
import { createClient } from '@supabase/supabase-js';
import 'react-native-url-polyfill/auto';

const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  console.warn(
    '[WearCare] Supabase environment variables are not set. ' +
    'Copy .env.example to .env and add your Supabase credentials.'
  );
}

export const supabase = createClient(supabaseUrl ?? '', supabaseAnonKey ?? '', {
  auth: {
    storage: AsyncStorage,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
});
