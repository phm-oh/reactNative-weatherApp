import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { styles } from '../styles/globalStyles';

export default function FavoriteCityItem({ item, onSelect, onRemove }) {
  return (
    <View style={styles.favoriteCityItem}>
      <TouchableOpacity
        style={styles.favoriteCityContent}
        onPress={() => onSelect(item)}
      >
        <Text style={styles.favoriteCityName}>
          {item.name}, {item.country}
        </Text>
        <Text style={styles.favoriteCityCoords}>
          📍 {item.coord.lat.toFixed(2)}, {item.coord.lon.toFixed(2)}
        </Text>
      </TouchableOpacity>
      <TouchableOpacity
        onPress={() => onRemove(item.id)}
        style={styles.deleteFavoriteButton}
      >
        <Text>🗑️</Text>
      </TouchableOpacity>
    </View>
  );
}
