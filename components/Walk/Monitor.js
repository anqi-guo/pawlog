import Reac, { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';


export default function Monitor({ 
  duration, 
  distance
}) {

  return (
    <View style={styles.container}>
      <Text style={styles.text}>Duration: {duration} seconds</Text>
      <Text style={styles.text}>Distance: {distance} meters</Text>
    </View>
  );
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