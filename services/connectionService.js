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

/**
 * Get all pending connection requests
 * received by the logged-in senior.
 */
async getReceivedRequests() {
  try {
    const { data, error } = await supabase.rpc(
      'get_received_connection_requests'
    );

    if (error) {
      return {
        success: false,
        error: error.message,
      };
    }

    return {
      success: true,
      requests: data,
    };
  } catch (err) {
    return {
      success: false,
      error: err.message,
    };
  }
},

/**
 * Get all connection requests
 * sent by the logged-in caretaker.
 */
async getSentRequests() {
  try {
    const { data, error } = await supabase.rpc(
      'get_sent_connection_requests'
    );

    if (error) {
      return {
        success: false,
        error: error.message,
      };
    }

    return {
      success: true,
      requests: data,
    };
  } catch (err) {
    return {
      success: false,
      error: err.message,
    };
  }
},

/**
 * Accept a connection request.
 */
async acceptConnection(connectionId) {
  try {
    const { data, error } = await supabase
      .from('connections')
      .update({
        status: 'accepted',
        accepted_at: new Date().toISOString(),
      })
      .eq('id', connectionId)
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
}
,

/**
 * Reject a connection request.
 */
async rejectConnection(connectionId) {
  try {
    const { data, error } = await supabase
      .from('connections')
      .update({
        status: 'rejected',
      })
      .eq('id', connectionId)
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

async getConnectedCaregivers() {
  try {
    const { data, error } = await supabase.rpc(
      'get_connected_caregivers'
    );

    if (error) {
      return {
        success: false,
        error: error.message,
      };
    }

    return {
      success: true,
      caregivers: data,
    };
  } catch (err) {
    return {
      success: false,
      error: err.message,
    };
  }
},

async getConnectedSeniors() {
  try {
    const { data, error } = await supabase.rpc(
      'get_connected_seniors'
    );

    if (error) {
      return {
        success: false,
        error: error.message,
      };
    }

    return {
      success: true,
      seniors: data,
    };
  } catch (err) {
    return {
      success: false,
      error: err.message,
    };
  }
}

};