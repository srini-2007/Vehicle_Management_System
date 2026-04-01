import axios from 'axios';
import MockAdapter from 'axios-mock-adapter';

const api = axios.create({
  baseURL: 'http://localhost:8080/api',
  timeout: 5000
});

// Mock everything so we don't need a real backend
const mock = new MockAdapter(api);

mock.onPost('/locations').reply(200, { success: true });
mock.onPost('/alerts').reply(200, { success: true });
mock.onGet('/alerts').reply(200, [
  { id: 1, type: 'Collision', severity: 'High', timestamp: new Date().toISOString(), status: 'IN progrss' },
  { id: 2, type: 'Speeding', severity: 'Medium', timestamp: new Date(Date.now() - 86400000).toISOString(), status: 'Active' },
]);
mock.onGet('/locations').reply(200, []);
mock.onAny().reply(200, { success: true });

export default api;
