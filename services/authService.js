import { supabase } from '@/supabase/client';

export const authService = {
  /**
   * Register a new WearCare user
   */
  async register({ fullName, email, phone, password, role }) {
    try {
      // Step 1: Create authentication user
      const { data: authData, error: authError } =
        await supabase.auth.signUp({
          email,
          password,
        });

      if (authError) {
        return {
          success: false,
          error: authError.message,
        };
      }

      const user = authData.user;

      if (!user) {
        return {
          success: false,
          error: 'User creation failed.',
        };
      }

      // Step 2: Create profile
      const { error: profileError } = await supabase
        .from('profiles')
        .insert({
          id: user.id,
          full_name: fullName,
          email,
          phone,
          role,
        });

      if (profileError) {
        return {
          success: false,
          error: profileError.message,
        };
      }

      return {
        success: true,
        user,
        session: authData.session,
      };
    } catch (err) {
      return {
        success: false,
        error: err.message,
      };
    }
  },

  /**
   * Login
   */
  async login({ email, password }) {
  try {
    // Step 1 - Authenticate
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      return {
        success: false,
        error: error.message,
      };
    }

    // Step 2 - Fetch profile
    const profileResult = await this.getProfile(data.user.id);

    if (!profileResult.success) {
      return {
        success: false,
        error: profileResult.error,
      };
    }

    return {
      success: true,
      user: data.user,
      session: data.session,
      profile: profileResult.profile,
    };
  } catch (err) {
    return {
      success: false,
      error: err.message,
    };
  }
},

  /**
   * Logout
   */
  async logout() {
    const { error } = await supabase.auth.signOut();

    return {
      success: !error,
      error: error?.message ?? null,
    };
  },

  /**
   * Get current session
   */
  async getSession() {
    const { data, error } = await supabase.auth.getSession();

    return {
      success: !error,
      session: data.session,
      error: error?.message ?? null,
    };
  },

  /**
   * Get authenticated user
   */
  async getCurrentUser() {
    const { data, error } = await supabase.auth.getUser();

    return {
      success: !error,
      user: data.user,
      error: error?.message ?? null,
    };
  },

  /**
   * Fetch profile
   */
  async getProfile(userId) {
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', userId)
      .single();

    return {
      success: !error,
      profile: data,
      error: error?.message ?? null,
    };
  },

  /**
   * Password reset
   */
  async sendPasswordReset(email) {
    const { error } = await supabase.auth.resetPasswordForEmail(email);

    return {
      success: !error,
      error: error?.message ??null,
    };
  },

  /**
   * Listen for auth changes
   */
  onAuthStateChange(callback) {
    return supabase.auth.onAuthStateChange(callback);
  },
};