import * as Location from 'expo-location';

export async function getCurrentPosition() {
  const { status } = await Location.requestForegroundPermissionsAsync();
  if (status !== 'granted') {
    return { success: false, reason: 'permission_denied' };
  }

  const location = await Location.getCurrentPositionAsync({});
  return { success: true, location };
}
