import React, { useEffect, useState } from 'react';
import { View, StyleSheet, Text, PermissionsAndroid, Platform } from 'react-native';
import MapView, { Marker } from 'react-native-maps';
import MapViewDirections from 'react-native-maps-directions';
import database from '@react-native-firebase/database';
import Geolocation from 'react-native-geolocation-service';
import { simulateRiderMovement } from './simulateRider';


const GOOGLE_MAPS_APIKEY = 'YOUR_GOOGLE_MAPS_API_KEY'; // 🔑 Replace with your key

const UserTrackingScreen = ({ route }) => {
  // ✅ Use dummy riderId if nothing is passed
  const riderId = route?.params?.riderId || 'dummyRider1';

  const [riderLocation, setRiderLocation] = useState(null);
  const [userLocation, setUserLocation] = useState(null);

  // 🔹 Request location permission for Android
  const requestLocationPermission = async () => {
    if (Platform.OS === 'android') {
      try {
        const granted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
          {
            title: 'Location Permission',
            message: 'We need access to your location to track rider',
            buttonPositive: 'OK',
          }
        );
        return granted === PermissionsAndroid.RESULTS.GRANTED;
      } catch (err) {
        console.warn(err);
        return false;
      }
    }
    return true;
  };

  // 🔹 Get user location
  useEffect(() => {
    requestLocationPermission().then(granted => {
      if (granted) {
        Geolocation.getCurrentPosition(
          pos => {
            const { latitude, longitude } = pos.coords;
            setUserLocation({ latitude, longitude });
          },
          error => console.log('Error getting location:', error),
          { enableHighAccuracy: true, timeout: 15000, maximumAge: 10000 }
        );
      }
    });
  simulateRiderMovement('dummyRider1');
  }, []);

  // 🔹 Listen for rider location from Firebase (dummy rider)
  useEffect(() => {
    const ref = database().ref(`riders/${riderId}`);
    ref.on('value', snapshot => {
      if (snapshot.exists()) {
        const { lat, lng } = snapshot.val();
        setRiderLocation({ latitude: lat, longitude: lng });
      } else {
        // ✅ If rider doesn’t exist, set a default dummy location
        setRiderLocation({ latitude: 24.8607, longitude: 67.0011 }); // Karachi coords as example
      }
    });
    return () => ref.off();
  }, [riderId]);

  if (!userLocation) {
    return (
      <View style={styles.center}>
        <Text>Fetching your location...</Text>
      </View>
    );
  }

  return (
    <MapView
      style={styles.map}
      initialRegion={{
        latitude: userLocation.latitude,
        longitude: userLocation.longitude,
        latitudeDelta: 0.05,
        longitudeDelta: 0.05,
      }}
    >
      {/* User Marker */}
      <Marker coordinate={userLocation} title="You" pinColor="blue" />

      {/* Rider Marker */}
      {riderLocation && (
        <Marker coordinate={riderLocation} title="Rider" pinColor="green" />
      )}

      {/* Route between Rider and User */}
      {riderLocation && (
        <MapViewDirections
          origin={riderLocation}
          destination={userLocation}
          apikey={GOOGLE_MAPS_APIKEY}
          strokeWidth={5}
          strokeColor="green"
          optimizeWaypoints={true}
        />
      )}
    </MapView>
  );
};

export default UserTrackingScreen;

const styles = StyleSheet.create({
  map: { flex: 1 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
});
