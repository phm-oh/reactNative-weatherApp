import React from 'react';
import { View, Text } from 'react-native';
import { isApiKeyConfigured } from '../config/api';
import { styles } from '../styles/globalStyles';

export default function ApiKeyWarning() {
  if (isApiKeyConfigured()) {
    return null;
  }

  return (
    <View style={styles.apiWarning}>
      <Text style={styles.apiWarningText}>⚠️ ต้องตั้งค่า API Key ก่อนใช้งาน!</Text>
      <Text style={styles.apiWarningSubtext}>สมัครฟรีที่ openweathermap.org</Text>
    </View>
  );
}
