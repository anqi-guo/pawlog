import { StyleSheet, View } from "react-native";
import React, { useState, useEffect } from "react";
import MapView, { Marker, Polyline } from "react-native-maps";
import Monitor from "./Monitor";
import { G } from "react-native-svg";
import { GlobalStyles } from "../../constants/styles";

export default function Map({ params }) {
  const { 
    positions, 
    startTime, 
    duration, 
    distance,
  } = params;

  const [region, setRegion] = useState({});

  useEffect(() => {
    MapComponent();
  }, []);

  const MapComponent = () => {
    // Calculate bounding box
    const minLat = Math.min(...positions.map(coord => coord.latitude));
    const maxLat = Math.max(...positions.map(coord => coord.latitude));
    const minLng = Math.min(...positions.map(coord => coord.longitude));
    const maxLng = Math.max(...positions.map(coord => coord.longitude));
  
    // Calculate center
    const centerLat = (minLat + maxLat) / 2;
    const centerLng = (minLng + maxLng) / 2;
  
    // Calculate deltas
    const deltaLat = maxLat - minLat;
    const deltaLng = maxLng - minLng;
  
    // Set map region
    const region = {
      latitude: centerLat,
      longitude: centerLng,
      latitudeDelta: deltaLat * 1.5, 
      longitudeDelta: deltaLng * 1.5,
    };
    setRegion(region);
  }

  return (
    <View style={styles.container}>
      <MapView
        style={styles.map}
        region={region}
        provider="google"
      >
        <Polyline
          coordinates={positions}
          strokeWidth={3}
          strokeColor="blue"
          lineDashPattern={[1, 0]}
        />
        <Marker
          coordinate={positions[0]}
          title="Start"
          pinColor="green"
        />
        <Marker
          coordinate={positions[positions.length - 1]}
          title="End"
        />
      </MapView>
      <View style={styles.monitorContainer}>
        <Monitor
          startTime={startTime}
          duration={duration}
          positions={positions}
          distance={distance}
        />
      </View>
    </View>
  );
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
  monitorContainer: {
    position: "absolute",
    width: "100%",
    top: "10%",
    backgroundColor: GlobalStyles.colors.white,
    padding: 10,
    zIndex: 100,
    opacity: 0.8,
  },
});