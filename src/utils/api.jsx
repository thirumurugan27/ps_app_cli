import axios from 'axios';
import { getData, userLogout } from './session';
import DeviceInfo from 'react-native-device-info';
import AsyncStorage from '@react-native-async-storage/async-storage';

const apiBaseUrl = 'http://localhost:8090/api/ps_app_v3';
// Get API URL from org_config or use default
const getApiUrl = async () => {
  try {
    const savedConfig = await AsyncStorage.getItem('org_config');
    if (savedConfig) {
      const config = JSON.parse(savedConfig);
      return config.base_url || apiBaseUrl;
    }
    return apiBaseUrl;
  } catch (error) {
    return apiBaseUrl;
  }
};

const apiPostRequest = async (url, data, navigation) => {
  const token = await getData('auth_token');
  const deviceId = await DeviceInfo.getUniqueId();
  const apiUrl = await getApiUrl();
  try {
    const res = await axios.post(`${apiUrl}${url}`, data, {
      withCredentials: true,
      headers: {
        "Content-Type": data instanceof FormData ? "multipart/form-data" : "application/json",
        Cookie: `PS=${token}; Device-Identifier=${deviceId}`,
      },
    });
    return handleResponse(navigation, res);
  } catch (error) {
    if (error.status === 401) {
      handleUnAuth(navigation);
    }
    return { success: false, error: error.response.data.error };
  }
};

const apiPutRequest = async (url, data, navigation) => {
  const token = await getData('auth_token');
  const deviceId = await DeviceInfo.getUniqueId();
  const apiUrl = await getApiUrl();
  try {
    const res = await axios.put(`${apiUrl}${url}`, data, {
      withCredentials: true,
      headers: {
        Cookie: `PS=${token}; Device-Identifier=${deviceId}`,
      },
    });
    return handleResponse(navigation, res);
  } catch (error) {
    if (error.status === 401) {
      handleUnAuth(navigation);
    }
    return { success: false, error: error.response?.data?.error || error.message };
  }
};


const apiDeleteRequest = async (url, navigation,data) => {
  const token = await getData('auth_token');
  const deviceId = await DeviceInfo.getUniqueId();
  const apiUrl = await getApiUrl();
  try {
    const res = await axios.delete(`${apiUrl}${url}`, {
      data,
      withCredentials: true,
      headers: {
        Cookie: `PS=${token}; Device-Identifier=${deviceId}`,
      },
    });
    return handleResponse(navigation, res);
  } catch (error) {
    if (error.status === 401) {
      handleUnAuth(navigation);
    }
    return { success: false, error: error.response.data.error };
  }
};

const apiGetRequest = async (url, navigation, rawUrl) => {
  try {
    const token = await getData('auth_token');
    const deviceId = await DeviceInfo.getUniqueId();
    const apiUrl = await getApiUrl();
    const requestUrl = rawUrl ? url : `${apiUrl}${url}`;
    const res = await axios.get(requestUrl, {
      withCredentials: true,
      headers: {
        Cookie: `PS=${token}; Device-Identifier=${deviceId}`,
      },
    });

    return handleResponse(navigation, res, rawUrl);
  } catch (error) {
    if (error.status === 401) {
      handleUnAuth(navigation, rawUrl);
    }
    return { success: false, error: error.response.data.error };
  }
};

const handleResponse = (navigation, res, noLogout) => {
  if (res.status === 200) {
    return { success: true, data: res.data.data };
  } else {
    if (res.status === 401) {
      handleUnAuth(navigation, noLogout);
    }
    return { success: false, error: res.data };
  }
};

const handleUnAuth = (navigation, noLogout) => {
  if (!noLogout) {
    userLogout();
    navigation.replace('AuthLogin');
  }
};

export { apiPostRequest, apiGetRequest, apiDeleteRequest, getApiUrl,apiPutRequest };
