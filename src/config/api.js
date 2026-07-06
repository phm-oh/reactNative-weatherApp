// API Key - สมัครฟรีที่ https://openweathermap.org
export const API_KEY = 'YOUR_API_KEY_HERE';
export const BASE_URL = 'https://api.openweathermap.org/data/2.5';

export function isApiKeyConfigured() {
  return Boolean(API_KEY && API_KEY !== 'YOUR_API_KEY_HERE');
}
