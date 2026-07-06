import React, { useState, useEffect } from 'react';
import {
  Text,
  ScrollView,
  SafeAreaView,
  StatusBar,
  Alert,
  RefreshControl,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { fetchWeatherByCoords, fetchWeatherByCity } from '../services/weatherApi';
import { getCurrentPosition } from '../services/locationService';
import { loadFavorites, saveFavorites } from '../services/favoritesStorage';
import { getBackgroundGradient } from '../utils/weatherHelpers';
import { styles } from '../styles/globalStyles';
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

export default function WeatherScreen() {
  const [currentWeather, setCurrentWeather] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [searchText, setSearchText] = useState('');
  const [error, setError] = useState(null);
  const [location, setLocation] = useState(null);
  const [activeTab, setActiveTab] = useState('current');

  useEffect(() => {
    initializeApp();
  }, []);

  const initializeApp = async () => {
    const stored = await loadFavorites();
    setFavorites(stored);
    await handleGetCurrentLocation();
  };

  const applyWeatherResult = ({ current, forecast: forecastData }) => {
    setCurrentWeather(current);
    setForecast(forecastData);
  };

  const getWeatherByCoords = async (lat, lon) => {
    try {
      setLoading(true);
      setError(null);
      const result = await fetchWeatherByCoords(lat, lon);
      applyWeatherResult(result);
    } catch (err) {
      console.error('Weather API error:', err);
      setError(`ข้อผิดพลาด: ${err.message} 🌐`);
    } finally {
      setLoading(false);
    }
  };

  const handleGetCurrentLocation = async () => {
    try {
      setLoading(true);
      setError(null);

      const result = await getCurrentPosition();
      if (!result.success) {
        Alert.alert(
          'ขออนุญาต',
          'แอปต้องการสิทธิ์เข้าถึงตำแหน่ง เพื่อแสดงสภาพอากาศในพื้นที่ของคุณ 📍',
          [
            { text: 'ยกเลิก', style: 'cancel' },
            { text: 'ตั้งค่า', onPress: handleGetCurrentLocation },
          ]
        );
        setLoading(false);
        return;
      }

      setLocation(result.location);
      await getWeatherByCoords(
        result.location.coords.latitude,
        result.location.coords.longitude
      );
    } catch (err) {
      console.error('Location error:', err);
      setError('ไม่สามารถหาตำแหน่งได้ กรุณาค้นหาเมืองแทน 📍');
      setLoading(false);
    }
  };

  const searchCity = async () => {
    const cityName = searchText.trim();
    if (!cityName) {
      Alert.alert('ค้นหาเมือง', 'กรุณาใส่ชื่อเมือง! 🔍');
      return;
    }

    try {
      setLoading(true);
      setError(null);
      const result = await fetchWeatherByCity(cityName);
      applyWeatherResult(result);
      setSearchText('');
      setActiveTab('current');
    } catch (err) {
      console.error('Search error:', err);
      Alert.alert('ข้อผิดพลาด', err.message);
    } finally {
      setLoading(false);
    }
  };

  const toggleFavorite = async () => {
    if (!currentWeather) return;

    const cityData = {
      id: currentWeather.id,
      name: currentWeather.name,
      country: currentWeather.sys.country,
      coord: currentWeather.coord,
    };

    const isAlreadyFavorite = favorites.some((fav) => fav.id === cityData.id);
    let newFavorites;

    if (isAlreadyFavorite) {
      newFavorites = favorites.filter((fav) => fav.id !== cityData.id);
      Alert.alert('ลบแล้ว! 💔', `ลบ ${cityData.name} ออกจากรายการโปรดแล้ว`);
    } else {
      newFavorites = [...favorites, cityData];
      Alert.alert('เพิ่มแล้ว! ❤️', `เพิ่ม ${cityData.name} ลงในรายการโปรดแล้ว`);
    }

    setFavorites(newFavorites);
    await saveFavorites(newFavorites);
  };

  const selectFavoriteCity = async (city) => {
    await getWeatherByCoords(city.coord.lat, city.coord.lon);
    setActiveTab('current');
  };

  const removeFavorite = async (cityId) => {
    Alert.alert('ลบเมืองโปรด', 'แน่ใจมั้ยว่าจะลบเมืองนี้? 💔', [
      { text: 'ยกเลิก', style: 'cancel' },
      {
        text: 'ลบเลย!',
        style: 'destructive',
        onPress: async () => {
          const newFavorites = favorites.filter((fav) => fav.id !== cityId);
          setFavorites(newFavorites);
          await saveFavorites(newFavorites);
        },
      },
    ]);
  };

  const onRefresh = async () => {
    setRefreshing(true);
    if (location) {
      await getWeatherByCoords(
        location.coords.latitude,
        location.coords.longitude
      );
    } else {
      await handleGetCurrentLocation();
    }
    setRefreshing(false);
  };

  const isFavorite =
    currentWeather && favorites.some((fav) => fav.id === currentWeather.id);

  return (
    <LinearGradient
      colors={getBackgroundGradient(currentWeather)}
      style={styles.container}
    >
      <SafeAreaView style={styles.safeArea}>
        <StatusBar barStyle="light-content" />

        <Header onLocationPress={handleGetCurrentLocation} loading={loading} />

        <SearchBar
          searchText={searchText}
          onChangeText={setSearchText}
          onSearch={searchCity}
          loading={loading}
        />

        <TabBar
          activeTab={activeTab}
          onTabChange={setActiveTab}
          favoritesCount={favorites.length}
        />

        <ScrollView
          style={styles.content}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
              tintColor="#fff"
              colors={['#fff']}
            />
          }
        >
          {loading && <LoadingView />}
          {error && <ErrorView message={error} onRetry={handleGetCurrentLocation} />}

          {activeTab === 'current' && !loading && !error && (
            <>
              {currentWeather ? (
                <CurrentWeatherCard
                  currentWeather={currentWeather}
                  isFavorite={isFavorite}
                  onToggleFavorite={toggleFavorite}
                />
              ) : (
                <EmptyState
                  icon="🌍"
                  title="ยินดีต้อนรับ!"
                  subtitle="ค้นหาเมืองหรือใช้ตำแหน่งปัจจุบัน"
                />
              )}
            </>
          )}

          {activeTab === 'forecast' && !loading && (
            <>
              {forecast.length > 0 ? (
                <>
                  <Text style={styles.sectionTitle}>พยากรณ์อากาศ 5 วัน</Text>
                  {forecast.map((item, index) => (
                    <ForecastItem key={index} item={item} />
                  ))}
                </>
              ) : (
                <EmptyState
                  icon="📅"
                  title="ไม่มีข้อมูลพยากรณ์"
                  subtitle="ค้นหาเมืองเพื่อดูพยากรณ์อากาศ"
                />
              )}
            </>
          )}

          {activeTab === 'favorites' && (
            <>
              {favorites.length > 0 ? (
                <>
                  <Text style={styles.sectionTitle}>
                    เมืองโปรด ({favorites.length})
                  </Text>
                  {favorites.map((item) => (
                    <FavoriteCityItem
                      key={item.id}
                      item={item}
                      onSelect={selectFavoriteCity}
                      onRemove={removeFavorite}
                    />
                  ))}
                </>
              ) : (
                <EmptyState
                  icon="❤️"
                  title="ไม่มีเมืองโปรด"
                  subtitle="เพิ่มเมืองโปรดโดยกดไอคอนหัวใจ"
                />
              )}
            </>
          )}
        </ScrollView>

        <ApiKeyWarning />
      </SafeAreaView>
    </LinearGradient>
  );
}
