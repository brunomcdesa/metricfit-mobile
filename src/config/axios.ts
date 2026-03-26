import axios from 'axios';
import * as SecureStore from 'expo-secure-store';

const baseURL = 'https://metric-fit.onrender.com';

const axiosPublic = axios.create({ baseURL });
const axiosPrivate = axios.create({ baseURL });

axiosPrivate.interceptors.request.use(async (config) => {
  try {
    const token = await SecureStore.getItemAsync('userToken');

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    
    return config;
  } catch (error) {
    return config;
  }
});

export { axiosPrivate, axiosPublic };
