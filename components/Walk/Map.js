import { StyleSheet, Text, View, TouchableOpacity } from 'react-native'
import React, { useState, useEffect, useRef } from "react";
import MapView, { Marker, Polyline } from "react-native-maps";
import * as Location from "expo-location";
import Monitor from '../Walk/Monitor';

export default function Map({ navigation, route}) {
  const { positions, startTime, duration, distance } = route.params.data[0];
  
  return (
    <View style={styles.container}>
      <MapView
        style={styles.map}
        initialRegion={{
          latitude: positions[0].latitude,
          longitude: positions[0].longitude,
          latitudeDelta: 0.005,
          longitudeDelta: 0.005,
        }}
      >
        <Polyline 
          coordinates={positions} 
          strokeWidth={3} 
          strokeColor="blue" 
          lineDashPattern={[1, 5]}
        />
      </MapView>
      <View style={styles.monitorContainer}>
        <Monitor 
          startTime={startTime}
          duration={duration} 
          positions={positions}
          distanceFromDB={distance} 
        />
      </View>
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