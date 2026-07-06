import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { WEATHER_ICONS } from '../constants/weatherTheme';
import { formatTime } from '../utils/formatters';
import { styles } from '../styles/globalStyles';

export default function CurrentWeatherCard({
  currentWeather,
  isFavorite,
  onToggleFavorite,
}) {
  if (!currentWeather) {
    return null;
  }

  const weather = currentWeather.weather[0];

  return (
    <View style={styles.currentWeatherCard}>
      <View style={styles.currentWeatherHeader}>
        <View>
          <Text style={styles.cityName}>
            {currentWeather.name}, {currentWeather.sys.country}
          </Text>
          <Text style={styles.weatherDescription}>{weather.description}</Text>
        </View>
        <TouchableOpacity onPress={onToggleFavorite} style={styles.favoriteButton}>
          <Text style={styles.favoriteIcon}>{isFavorite ? '❤️' : '🤍'}</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.currentWeatherMain}>
        <Text style={styles.weatherIcon}>
          {WEATHER_ICONS[weather.icon] || '🌤️'}
        </Text>
        <Text style={styles.temperature}>
          {Math.round(currentWeather.main.temp)}°C
        </Text>
      </View>

      <View style={styles.weatherDetails}>
        <View style={styles.weatherDetailItem}>
          <Text style={styles.weatherDetailLabel}>ความรู้สึก</Text>
          <Text style={styles.weatherDetailValue}>
            {Math.round(currentWeather.main.feels_like)}°C
          </Text>
        </View>
        <View style={styles.weatherDetailItem}>
          <Text style={styles.weatherDetailLabel}>ความชื้น</Text>
          <Text style={styles.weatherDetailValue}>
            {currentWeather.main.humidity}%
          </Text>
        </View>
        <View style={styles.weatherDetailItem}>
          <Text style={styles.weatherDetailLabel}>ลม</Text>
          <Text style={styles.weatherDetailValue}>
            {currentWeather.wind.speed} m/s
          </Text>
        </View>
        <View style={styles.weatherDetailItem}>
          <Text style={styles.weatherDetailLabel}>ความกดอากาศ</Text>
          <Text style={styles.weatherDetailValue}>
            {currentWeather.main.pressure} hPa
          </Text>
        </View>
      </View>

      <View style={styles.sunTimes}>
        <View style={styles.sunTimeItem}>
          <Text style={styles.sunTimeIcon}>🌅</Text>
          <Text style={styles.sunTimeLabel}>พระอาทิตย์ขึ้น</Text>
          <Text style={styles.sunTimeValue}>
            {formatTime(currentWeather.sys.sunrise)}
          </Text>
        </View>
        <View style={styles.sunTimeItem}>
          <Text style={styles.sunTimeIcon}>🌇</Text>
          <Text style={styles.sunTimeLabel}>พระอาทิตย์ตก</Text>
          <Text style={styles.sunTimeValue}>
            {formatTime(currentWeather.sys.sunset)}
          </Text>
        </View>
      </View>
    </View>
  );
}
