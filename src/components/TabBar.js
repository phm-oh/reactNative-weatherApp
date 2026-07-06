import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { styles } from '../styles/globalStyles';

export default function TabBar({ activeTab, onTabChange, favoritesCount }) {
  return (
    <View style={styles.tabContainer}>
      <TouchableOpacity
        style={[styles.tab, activeTab === 'current' && styles.activeTab]}
        onPress={() => onTabChange('current')}
      >
        <Text style={[styles.tabText, activeTab === 'current' && styles.activeTabText]}>
          🌤️ ปัจจุบัน
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.tab, activeTab === 'forecast' && styles.activeTab]}
        onPress={() => onTabChange('forecast')}
      >
        <Text style={[styles.tabText, activeTab === 'forecast' && styles.activeTabText]}>
          📅 พยากรณ์
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.tab, activeTab === 'favorites' && styles.activeTab]}
        onPress={() => onTabChange('favorites')}
      >
        <Text style={[styles.tabText, activeTab === 'favorites' && styles.activeTabText]}>
          ❤️ โปรด ({favoritesCount})
        </Text>
      </TouchableOpacity>
    </View>
  );
}
