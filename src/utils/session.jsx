import AsyncStorage from '@react-native-async-storage/async-storage';

// Session management utilities
export const checkLogin = async () => {
  try {
    const token = await AsyncStorage.getItem('auth_token');
    const userStatus = await AsyncStorage.getItem('user_status');

    if (!token) {
      return false;
    }

    // Check if user needs verification
    if (userStatus === 'pending_verification') {
      return 'verification';
    }

    return true;
  } catch (error) {
    return false;
  }
};

export const setAuthToken = async token => {
  try {
    await AsyncStorage.setItem('auth_token', token);
    return true;
  } catch (error) {
    return false;
  }
};

export const getAuthToken = async () => {
  try {
    return await AsyncStorage.getItem('auth_token');
  } catch (error) {
    return null;
  }
};

export const setUserStatus = async status => {
  try {
    await AsyncStorage.setItem('user_status', status);
    return true;
  } catch (error) {
    return false;
  }
};

export const getUserStatus = async () => {
  try {
    return await AsyncStorage.getItem('user_status');
  } catch (error) {
    return null;
  }
};

export const clearSession = async () => {
  try {
    await AsyncStorage.multiRemove(['auth_token', 'user_status', 'user_data']);
    return true;
  } catch (error) {
    return false;
  }
};

export const setUserData = async userData => {
  try {
    await AsyncStorage.setItem('user_data', JSON.stringify(userData));
    await AsyncStorage.setItem('PSNAME', userData.name || 'Name');
    await AsyncStorage.setItem('PSPROFILE', userData.profile_url || '');
    return true;
  } catch (error) {
    return false;
  }
};

export const getUserData = async () => {
  try {
    const userData = await AsyncStorage.getItem('user_data');
    return userData ? JSON.parse(userData) : null;
  } catch (error) {
    console.error('Error getting user data:', error);
    return null;
  }
};

// Get data by key (compatible with the original API pattern)
export const getData = async key => {
  try {
    return await AsyncStorage.getItem(key);
  } catch (error) {
    console.error(`Error getting data for key ${key}:`, error);
    return null;
  }
};

// Set data by key
export const setData = async (key, value) => {
  try {
    await AsyncStorage.setItem(key, value);
    return true;
  } catch (error) {
    console.error(`Error setting data for key ${key}:`, error);
    return false;
  }
};

// User logout function
export const userLogout = async () => {
  try {
    await clearSession();
    return true;
  } catch (error) {
    console.error('Error during logout:', error);
    return false;
  }
};
