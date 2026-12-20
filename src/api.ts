import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.PROD ? 'https://3bde1166556f1eb9.mokky.dev' : '/api'
});

export default api;
