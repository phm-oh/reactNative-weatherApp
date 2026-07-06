import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { styles } from '../styles/globalStyles';

export default function Header({ onLocationPress, loading }) {
  return (
    <View style={styles.header}>
      <Text style={styles.headerTitle}>🌤️ Weather App</Text>
      <TouchableOpacity onPress={onLocationPress} disabled={loading}>
        <Text style={styles.locationButton}>📍</Text>
      </TouchableOpacity>
    </View>
  );
}
