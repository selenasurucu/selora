import axios from 'axios';
import { auth } from './firebase';

const api = axios.create({
  baseURL: 'http://localhost:8080/api',
});

//add firebase token to every request if the user is logged in
api.interceptors.request.use(async (config) => {
  const user = auth.currentUser;
  if (user) {
    const token = await user.getIdToken();
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

//returns the error message coming from the backend
export function getErrorMessage(error) {
  return error.response?.data?.message || 'Something went wrong, please try again';
}

export default api;