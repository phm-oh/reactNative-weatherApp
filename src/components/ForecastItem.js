import React from 'react';
import { View, Text } from 'react-native';
import { WEATHER_ICONS } from '../constants/weatherTheme';
import { formatDate } from '../utils/formatters';
import { styles } from '../styles/globalStyles';

export default function ForecastItem({ item }) {
  const weather = item.weather[0];

  return (
    <View style={styles.forecastItem}>
      <Text style={styles.forecastDate}>{formatDate(item.dt)}</Text>
      <Text style={styles.forecastIcon}>
        {WEATHER_ICONS[weather.icon] || '🌤️'}
      </Text>
      <Text style={styles.forecastTemp}>{Math.round(item.main.temp)}°C</Text>
      <Text style={styles.forecastDescription}>{weather.description}</Text>
      <Text style={styles.forecastHumidity}>💧 {item.main.humidity}%</Text>
    </View>
  );
}
