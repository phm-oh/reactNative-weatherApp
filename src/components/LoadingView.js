import React from 'react';
import { View, Text, ActivityIndicator } from 'react-native';
import { styles } from '../styles/globalStyles';

export default function LoadingView() {
  return (
    <View style={styles.loadingContainer}>
      <ActivityIndicator size="large" color="#fff" />
      <Text style={styles.loadingText}>กำลังโหลดข้อมูล... ⏳</Text>
    </View>
  );
}
