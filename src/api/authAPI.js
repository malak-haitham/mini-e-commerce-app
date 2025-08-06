import { guestApi } from '../config/axios';

export const authAPI = {
  login: (data) => guestApi.post('/auth/login', data),
};
