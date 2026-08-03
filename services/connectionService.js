import { supabase } from '@/supabase/client';

export const connectionService = {
  /**
   * Find a senior by WearCare ID.
   * Used before sending a connection request.
   */
  async findSeniorByWearCareId(wearcareId) {
  try {
    const { data, error } = await supabase.rpc(
      'find_senior_by_wearcare_id',
      {
        p_wearcare_id: wearcareId,
      }
    );

    if (error) {
      return {
        success: false,
        error: error.message,
      };
    }

    if (!data || data.length === 0) {
      return {
        success: false,
        error: 'Senior not found.',
      };
    }

    return {
      success: true,
      senior: data[0],
    };
  } catch (err) {
    return {
      success: false,
      error: err.message,
    };
  }
},

/**
 * Send a connection request to a senior.
 */
/**
 * Send a connection request to a senior.
 */
async sendConnectionRequest(seniorId) {
  try {
    // Logged-in caregiver
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    if (authError || !user) {
      return {
        success: false,
        error: 'User not authenticated.',
      };
    }

    // Prevent duplicate requests
    const { data: existing } = await supabase
      .from('connections')
      .select('id, status')
      .eq('caregiver_id', user.id)
      .eq('senior_id', seniorId)
      .maybeSingle();

    if (existing) {
      return {
        success: false,
        error: `Connection already ${existing.status}.`,
      };
    }

    // Create request
    const { data, error } = await supabase
      .from('connections')
      .insert({
        caregiver_id: user.id,
        senior_id: seniorId,
        status: 'pending',
      })
      .select()
      .single();

    if (error) {
      return {
        success: false,
        error: error.message,
      };
    }

    return {
      success: true,
      connection: data,
    };
  } catch (err) {
    return {
      success: false,
      error: err.message,
    };
  }
},

};