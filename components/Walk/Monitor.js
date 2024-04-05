import { StyleSheet, Text, View } from "react-native";
import { useFonts } from "expo-font";


export default function Monitor({ duration, distance }) {
  const [fontsLoaded] = useFonts({
    roboto: require("../../assets/fonts/Roboto-Black.ttf"), // Load the font file
  });

  if (!fontsLoaded) {
    return null; // Return a loading indicator until fonts are loaded
  }
  
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Duration: {duration} seconds</Text>
      <Text style={styles.text}>Distance: {distance} meters</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    marginTop: 20,
  },
  text: {
    fontFamily: "roboto",
    fontSize: 18,
    marginBottom: 10,
  },
});
