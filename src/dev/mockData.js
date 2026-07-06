/**
 * ข้อมูลจำลองสำหรับ Preview component (ไม่ต้องเรียก API)
 * โครงสร้างคล้าย JSON จาก OpenWeatherMap
 */

export const MOCK_CURRENT_WEATHER = {
  id: 1609350,
  name: 'Bangkok',
  coord: { lat: 13.75, lon: 100.5 },
  weather: [
    {
      id: 803,
      main: 'Clouds',
      description: 'เมฆมาก',
      icon: '04d',
    },
  ],
  main: {
    temp: 32.5,
    feels_like: 38.2,
    humidity: 65,
    pressure: 1012,
  },
  wind: { speed: 2.5 },
  sys: {
    country: 'TH',
    sunrise: 1749678000,
    sunset: 1749723600,
  },
};

export const MOCK_FORECAST_ITEM = {
  dt: 1749700000,
  main: { temp: 31, humidity: 70 },
  weather: [
    {
      main: 'Rain',
      description: 'ฝนตกเล็กน้อย',
      icon: '10d',
    },
  ],
};

export const MOCK_FAVORITE_CITY = {
  id: 1609350,
  name: 'Bangkok',
  country: 'TH',
  coord: { lat: 13.75, lon: 100.5 },
};
