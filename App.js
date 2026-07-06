import React from 'react';
import WeatherScreen from './src/screens/WeatherScreen';
import ComponentPlayground from './src/dev/ComponentPlayground';

/**
 * โหมดสอน component:
 *   USE_PLAYGROUND = true  → ดูทีละชิ้นใน Playground
 *   USE_PLAYGROUND = false → แอป Weather จริง (ส่งงาน)
 */
const USE_PLAYGROUND = false;

export default function App() {
  return USE_PLAYGROUND ? <ComponentPlayground /> : <WeatherScreen />;
}
