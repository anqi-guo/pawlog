import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import * as turf from '@turf/turf';

export default function Monitor({ duration, positions}) {
  
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Duration: {Math.round(duration)} seconds</Text>
      <Text style={styles.text}>Distance: {Math.round(calculateTotalDistance(positions))} meters</Text>
    </View>
  );
}

const distanceBetween = (from, to) => {
  const options = { units: 'meters' };
  const origin = turf.point([from.longitude, from.latitude]);
  const destination = turf.point([to.longitude, to.latitude]);
  return turf.distance(origin, destination, options);
};

const calculateTotalDistance = (positions) => {
  try {
    let totalDistance = 0;
    for (let i = 1; i < positions.length; i++) {
      const from = positions[i - 1];
      const to = positions[i];
      totalDistance += distanceBetween(from, to);
    }
    return totalDistance;
  } catch (error) {
    return 0;
  }
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    marginTop: 20,
  },
  text: {
    fontSize: 18,
    marginBottom: 10,
  },
});