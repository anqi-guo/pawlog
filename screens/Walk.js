import { StyleSheet, Text, View, TouchableOpacity } from 'react-native'
import React, { useState, useEffect, useRef } from "react";
import MapView, { Marker, Polyline } from "react-native-maps";
import * as Location from "expo-location";
import Monitor from '../components/Walk/Monitor';
import { useFocusEffect } from '@react-navigation/native'; // Import useFocusEffect


export default function Walk() {
  const [positions, setPositions] = useState([]);
  const [currentLocation, setCurrentLocation] = useState(null);
  const [isTracking, setIsTracking] = useState(false);
  const [startTime, setStartTime] = useState(null);
  const [duration, setDuration] = useState(null);
  const [showMonitor, setShowMonitor] = useState(false);

  const mapRef = useRef(null);

  useEffect(() => {
    if (!currentLocation) {
      getLocation();
    }
    
    if (isTracking) {
      const interval = setInterval(getLocation, 1000);
      return () => clearInterval(interval);
    }
  }, [currentLocation, isTracking]);

  const getLocation = () => {
    Location.requestForegroundPermissionsAsync()
      .then(({ status }) => {
        if (status !== "granted") {
          console.log("Permission not granted");
          return;
        }
        return Location.getCurrentPositionAsync({});
      })
      .then((location) => {
        const newCoords = {
          latitude: location.coords.latitude,
          longitude: location.coords.longitude,
        };
        if (location) {
          setCurrentLocation(newCoords);
          if (isTracking) {
            setPositions(prevPositions => {
              if (prevPositions.length === 0 ||
                location.coords.latitude !== prevPositions[prevPositions.length - 1].latitude ||
                location.coords.longitude !== prevPositions[prevPositions.length - 1].longitude) {
                return [...prevPositions, newCoords];
              } else {
                return prevPositions;
              }
            });
          }
        }
      })
      .catch(error => {
        console.log("Error getting location", error);
      });
  };

  const handleToggleTracking = () => {
    if (isTracking) {
      setDuration((new Date() - startTime) / 1000);
      setShowMonitor(true);
      //console.log("Positions array:", positions);
    } else {
      setStartTime(new Date());
      setPositions([]);
      handleCenterMap();
      setShowMonitor(false);
    }
    setIsTracking((prevIsTracking) => !prevIsTracking);
  };

  const handleCenterMap = () => {
    if (currentLocation) {
      mapRef.current.animateToRegion({
        latitude: currentLocation.latitude,
        longitude: currentLocation.longitude,
        latitudeDelta: 0.005,
        longitudeDelta: 0.005,
      });
    }
  };

  if (!currentLocation) {
    return (
      <View>
        <Text>Loading...</Text>
      </View>
    );
  }
  return (
    <View style={styles.container}>
      <MapView
        ref={mapRef}
        style={styles.map}

        initialRegion={{
          latitude: currentLocation.latitude,
          longitude: currentLocation.longitude,
          latitudeDelta: 0.005,
          longitudeDelta: 0.005,
        }}
        showsUserLocation={true}
        followsUserLocation={true}
      >
        <Polyline 
          coordinates={positions} 
          strokeWidth={3} 
          strokeColor="blue" 
          lineDashPattern={[1, 5]}
        />
      </MapView>
      <TouchableOpacity
        style={styles.button}
        onPress={handleToggleTracking}
      >
        <Text style={styles.buttonText}>
          {isTracking ? "End" : "Go"}
        </Text>
      </TouchableOpacity>
      {showMonitor && (
      <View style={styles.monitorContainer}>
        <Monitor 
          startTime={startTime}
          duration={duration} 
          positions={positions} 
        />
      </View>)}
      
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1, 
    justifyContent: "flex-end",
    alignItems: "center",
  },
  map: {
    ...StyleSheet.absoluteFillObject,
  },
  button: {
    backgroundColor: "blue",
    padding: 10,
    borderRadius: 40,
    width: 80,
    height: 80,
    justifyContent: "center",
    alignItems: "center",
    margin: 20,
  },
  buttonText: {
    color: "white",
    fontSize: 25,
    fontWeight: "bold",
  },
  monitorContainer: {
    position: 'absolute',
    width: '100%',
    top: '10%',
    backgroundColor: 'rgba(255, 255, 255, 0.7)',
    padding: 10,
    borderRadius: 10,
    zIndex: 100,
  },
})