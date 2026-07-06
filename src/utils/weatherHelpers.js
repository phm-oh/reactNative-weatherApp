import { WEATHER_GRADIENTS } from '../constants/weatherTheme';

export function getBackgroundGradient(currentWeather) {
  if (currentWeather) {
    const condition = currentWeather.weather[0].main;
    return WEATHER_GRADIENTS[condition] || WEATHER_GRADIENTS.default;
  }
  return WEATHER_GRADIENTS.default;
}
