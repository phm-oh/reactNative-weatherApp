import { API_KEY, BASE_URL, isApiKeyConfigured } from '../config/api';

function parseDailyForecast(forecastList) {
  return forecastList.filter((_, index) => index % 8 === 0).slice(0, 5);
}

async function fetchForecastByCoords(lat, lon) {
  const response = await fetch(
    `${BASE_URL}/forecast?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric&lang=th`
  );
  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.message || 'ไม่สามารถดึงข้อมูลพยากรณ์ได้');
  }
  return parseDailyForecast(data.list);
}

async function fetchForecastByCity(cityName) {
  const response = await fetch(
    `${BASE_URL}/forecast?q=${cityName}&appid=${API_KEY}&units=metric&lang=th`
  );
  const data = await response.json();
  if (!response.ok) {
    return [];
  }
  return parseDailyForecast(data.list);
}

export async function fetchWeatherByCoords(lat, lon) {
  if (!isApiKeyConfigured()) {
    throw new Error('ยังไม่ได้ตั้งค่า API Key! ดูวิธีตั้งค่าในคอมเมนต์ 🔑');
  }

  const currentResponse = await fetch(
    `${BASE_URL}/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric&lang=th`
  );
  const currentData = await currentResponse.json();

  if (!currentResponse.ok) {
    throw new Error(currentData.message || 'ไม่สามารถดึงข้อมูลได้');
  }

  const forecast = await fetchForecastByCoords(lat, lon);
  return { current: currentData, forecast };
}

export async function fetchWeatherByCity(cityName) {
  if (!isApiKeyConfigured()) {
    throw new Error('ยังไม่ได้ตั้งค่า API Key! ดูวิธีตั้งค่าในคอมเมนต์ 🔑');
  }

  const response = await fetch(
    `${BASE_URL}/weather?q=${cityName}&appid=${API_KEY}&units=metric&lang=th`
  );
  const data = await response.json();

  if (!response.ok) {
    const message =
      data.message === 'city not found' ? 'ไม่พบเมืองที่ค้นหา' : data.message;
    throw new Error(message);
  }

  const forecast = await fetchForecastByCity(cityName);
  return { current: data, forecast };
}
