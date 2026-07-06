/**
 * ไฟล์อ้างอิงครู — ครบทุก component (ใช้ตอนสรุปท้ายบท หรือเทียบคำตอบ)
 * นักเรียนสอนแบบค่อยสร้าง → ใช้ ComponentPlayground.js แทน
 */

import React, { useState } from 'react';
import { ScrollView, View, Text, SafeAreaView, Alert } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { WEATHER_GRADIENTS } from '../constants/weatherTheme';
import { styles } from '../styles/globalStyles';
import {
  MOCK_CURRENT_WEATHER,
  MOCK_FORECAST_ITEM,
  MOCK_FAVORITE_CITY,
} from './mockData';

import Header from '../components/Header';
import SearchBar from '../components/SearchBar';
import TabBar from '../components/TabBar';
import LoadingView from '../components/LoadingView';
import ErrorView from '../components/ErrorView';
import EmptyState from '../components/EmptyState';
import CurrentWeatherCard from '../components/CurrentWeatherCard';
import ForecastItem from '../components/ForecastItem';
import FavoriteCityItem from '../components/FavoriteCityItem';
import ApiKeyWarning from '../components/ApiKeyWarning';

export const PREVIEW = 'all';

const noop = () => Alert.alert('Preview', 'ปุ่มทำงาน (โหมดทดสอบ)');

function PreviewBlock({ title, children }) {
  return (
    <View style={playgroundStyles.block}>
      <Text style={playgroundStyles.blockTitle}>{title}</Text>
      {children}
    </View>
  );
}

export default function ComponentPlayground() {
  const [activeTab, setActiveTab] = useState('current');
  const [searchText, setSearchText] = useState('Bangkok');
  const [isFavorite, setIsFavorite] = useState(false);

  const show = (name) => PREVIEW === 'all' || PREVIEW === name;

  return (
    <LinearGradient colors={WEATHER_GRADIENTS.default} style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <View style={playgroundStyles.banner}>
          <Text style={playgroundStyles.bannerText}>
            🧪 Component Playground — PREVIEW: {PREVIEW}
          </Text>
        </View>
        <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
          {show('Header') && (
            <PreviewBlock title="Header">
              <Header onLocationPress={noop} loading={false} />
            </PreviewBlock>
          )}
          {show('SearchBar') && (
            <PreviewBlock title="SearchBar">
              <SearchBar
                searchText={searchText}
                onChangeText={setSearchText}
                onSearch={noop}
                loading={false}
              />
            </PreviewBlock>
          )}
          {show('TabBar') && (
            <PreviewBlock title="TabBar">
              <TabBar
                activeTab={activeTab}
                onTabChange={setActiveTab}
                favoritesCount={2}
              />
            </PreviewBlock>
          )}
          {show('LoadingView') && (
            <PreviewBlock title="LoadingView">
              <LoadingView />
            </PreviewBlock>
          )}
          {show('ErrorView') && (
            <PreviewBlock title="ErrorView">
              <ErrorView
                message="ข้อผิดพลาดตัวอย่าง: ไม่พบเมือง 🌐"
                onRetry={noop}
              />
            </PreviewBlock>
          )}
          {show('EmptyState') && (
            <PreviewBlock title="EmptyState">
              <EmptyState
                icon="🌍"
                title="ยินดีต้อนรับ!"
                subtitle="ค้นหาเมืองหรือใช้ตำแหน่งปัจจุบัน"
              />
            </PreviewBlock>
          )}
          {show('CurrentWeatherCard') && (
            <PreviewBlock title="CurrentWeatherCard">
              <CurrentWeatherCard
                currentWeather={MOCK_CURRENT_WEATHER}
                isFavorite={isFavorite}
                onToggleFavorite={() => setIsFavorite((v) => !v)}
              />
            </PreviewBlock>
          )}
          {show('ForecastItem') && (
            <PreviewBlock title="ForecastItem">
              <ForecastItem item={MOCK_FORECAST_ITEM} />
            </PreviewBlock>
          )}
          {show('FavoriteCityItem') && (
            <PreviewBlock title="FavoriteCityItem">
              <FavoriteCityItem
                item={MOCK_FAVORITE_CITY}
                onSelect={noop}
                onRemove={noop}
              />
            </PreviewBlock>
          )}
          {show('ApiKeyWarning') && (
            <PreviewBlock title="ApiKeyWarning">
              <ApiKeyWarning />
            </PreviewBlock>
          )}
        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
}

const playgroundStyles = {
  banner: {
    backgroundColor: 'rgba(0,0,0,0.35)',
    padding: 12,
    marginHorizontal: 16,
    marginTop: 8,
    borderRadius: 8,
  },
  bannerText: { color: '#fff', fontWeight: 'bold', fontSize: 14 },
  block: { marginBottom: 24 },
  blockTitle: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
    marginBottom: 8,
    opacity: 0.85,
    textTransform: 'uppercase',
  },
};
