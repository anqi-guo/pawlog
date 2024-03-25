import Reac, { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import * as turf from '@turf/turf';
import { writeWalkRecordToDB } from '../../firebase-files/firebaseHelper';

export default function Monitor({ 
  startTime, 
  duration, 
  positions,
  distanceFromDB
}) {
  useEffect(() => {
    if (!distanceFromDB) {
      writeWalkRecordToDB({
        startTime: startTime,
        positions: positions, 
        distance: formattedDistance, 
        duration: formattedDuration})
      }
  },[]);

  const formattedDuration = Math.round(duration);
  const formattedDistance = distanceFromDB ? distanceFromDB : Math.round(calculateTotalDistance(positions));
  
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Duration: {formattedDuration} seconds</Text>
      <Text style={styles.text}>Distance: {formattedDistance} meters</Text>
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