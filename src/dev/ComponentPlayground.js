/**
 * Component Playground — สอนแบบค่อยสร้าง (ทีละ component)
 *
 * ไม่ต้องแจกไฟล์ 190 บรรทัดตั้งแต่แรก!
 *
 * ขั้น 8: ครูแจกแค่โครงนี้ (~70 บรรทัด) + mockData.js
 * ขั้น 9–18: ทุกครั้งที่สร้าง component ใหม่ ให้นักเรียนเพิ่ม 3 อย่าง:
 *   1) import component
 *   2) บล็อก {show('ชื่อ') && <PreviewBlock>...</PreviewBlock>} ใน ScrollView
 *   3) export const PREVIEW = 'ชื่อ';
 *
 * ตอนสรุปท้ายบท: คัดลอกจาก ComponentPlayground.full.js หรือ PREVIEW = 'all'
 */

import React, { useState } from 'react';
import { ScrollView, View, Text, SafeAreaView, Alert } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { WEATHER_GRADIENTS } from '../constants/weatherTheme';
import { styles } from '../styles/globalStyles';

// ขั้น 16–18: เอา comment ออกเมื่อสอนถึง
// import { MOCK_CURRENT_WEATHER, MOCK_FORECAST_ITEM, MOCK_FAVORITE_CITY } from './mockData';

// ─── import component: เพิ่มทีละบรรทัดตามลำดับสอน ───
// ขั้น 9:
// import EmptyState from '../components/EmptyState';
// ขั้น 10:
// import ApiKeyWarning from '../components/ApiKeyWarning';
// ขั้น 11:
// import Header from '../components/Header';
// ขั้น 12:
// import SearchBar from '../components/SearchBar';
// ขั้น 13:
// import TabBar from '../components/TabBar';
// ขั้น 14:
// import LoadingView from '../components/LoadingView';
// ขั้น 15:
// import ErrorView from '../components/ErrorView';
// ขั้น 16:
// import CurrentWeatherCard from '../components/CurrentWeatherCard';
// ขั้น 17:
// import ForecastItem from '../components/ForecastItem';
// ขั้น 18:
// import FavoriteCityItem from '../components/FavoriteCityItem';

// ขั้น 8: '—' | ขั้น 9+: ชื่อ component ที่ uncomment แล้ว
export const PREVIEW = '_';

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
  // เพิ่ม state เมื่อสอนถึง component ที่ต้องใช้
  // const [searchText, setSearchText] = useState('Bangkok');      // ขั้น 12 SearchBar
  // const [activeTab, setActiveTab] = useState('current');        // ขั้น 13 TabBar
  // const [isFavorite, setIsFavorite] = useState(false);          // ขั้น 16 CurrentWeatherCard

  const show = (name) => PREVIEW === name;

  return (
    <LinearGradient colors={WEATHER_GRADIENTS.default} style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <View style={playgroundStyles.banner}>
          <Text style={playgroundStyles.bannerText}>
            🧪 Playground — PREVIEW: {PREVIEW}
          </Text>
          <Text style={playgroundStyles.bannerSub}>
            เพิ่ม import + บล็อก show() ทุกครั้งที่สร้าง component ใหม่
          </Text>
        </View>

        <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
          {/* ─── เพิ่มบล็อกทีละอันใน ScrollView ─── */}

          {/* ขั้น 9 — EmptyState */}
          {/* {show('EmptyState') && (
            <PreviewBlock title="EmptyState">
              <EmptyState
                icon="🌍"
                title="ยินดีต้อนรับ!"
                subtitle="ค้นหาเมืองหรือใช้ตำแหน่งปัจจุบัน"
              />
            </PreviewBlock>
          )} */}

          {/* ขั้น 10 — ApiKeyWarning */}
          {/* {show('ApiKeyWarning') && (
            <PreviewBlock title="ApiKeyWarning">
              <ApiKeyWarning />
            </PreviewBlock>
          )} */}

          {/* ขั้น 11 — Header */}
          {/* {show('Header') && (
            <PreviewBlock title="Header">
              <Header onLocationPress={noop} loading={false} />
            </PreviewBlock>
          )} */}

          {/* ขั้น 12 — SearchBar */}
          {/* {show('SearchBar') && (
            <PreviewBlock title="SearchBar">
              <SearchBar
                searchText={searchText}
                onChangeText={setSearchText}
                onSearch={noop}
                loading={false}
              />
            </PreviewBlock>
          )} */}

          {/* ขั้น 13 — TabBar */}
          {/* {show('TabBar') && (
            <PreviewBlock title="TabBar">
              <TabBar
                activeTab={activeTab}
                onTabChange={setActiveTab}
                favoritesCount={2}
              />
            </PreviewBlock>
          )} */}

          {/* ขั้น 14 — LoadingView */}
          {/* {show('LoadingView') && (
            <PreviewBlock title="LoadingView">
              <LoadingView />
            </PreviewBlock>
          )} */}

          {/* ขั้น 15 — ErrorView */}
          {/* {show('ErrorView') && (
            <PreviewBlock title="ErrorView">
              <ErrorView
                message="ข้อผิดพลาดตัวอย่าง: ไม่พบเมือง 🌐"
                onRetry={noop}
              />
            </PreviewBlock>
          )} */}

          {/* ขั้น 16 — CurrentWeatherCard (ต้อง import mockData) */}
          {/* {show('CurrentWeatherCard') && (
            <PreviewBlock title="CurrentWeatherCard">
              <CurrentWeatherCard
                currentWeather={MOCK_CURRENT_WEATHER}
                isFavorite={isFavorite}
                onToggleFavorite={() => setIsFavorite((v) => !v)}
              />
            </PreviewBlock>
          )} */}

          {/* ขั้น 17 — ForecastItem */}
          {/* {show('ForecastItem') && (
            <PreviewBlock title="ForecastItem">
              <ForecastItem item={MOCK_FORECAST_ITEM} />
            </PreviewBlock>
          )} */}

          {/* ขั้น 18 — FavoriteCityItem */}
          {/* {show('FavoriteCityItem') && (
            <PreviewBlock title="FavoriteCityItem">
              <FavoriteCityItem
                item={MOCK_FAVORITE_CITY}
                onSelect={noop}
                onRemove={noop}
              />
            </PreviewBlock>
          )} */}

          <Text style={playgroundStyles.hint}>
            ยังไม่มี component ใน Playground — เริ่มขั้น 9: สร้าง EmptyState แล้วเอา comment ออก
          </Text>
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
  bannerSub: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 11,
    marginTop: 4,
  },
  block: { marginBottom: 24 },
  blockTitle: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
    marginBottom: 8,
    opacity: 0.85,
    textTransform: 'uppercase',
  },
  hint: {
    color: 'rgba(255,255,255,0.7)',
    textAlign: 'center',
    marginTop: 40,
    paddingHorizontal: 20,
  },
};
