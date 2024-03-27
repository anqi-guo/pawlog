import { StyleSheet, Text, View, Image, TouchableOpacity } from "react-native";
import React, { useCallback, useState, useEffect } from "react";
import { GlobalStyles } from "../constants/styles";
import { useNavigation } from "@react-navigation/native";
import { useFonts } from 'expo-font';


export default function Start() {
  const navigation = useNavigation();
  const [fontsLoaded] = useFonts({
    'mallkis': require('../assets/fonts/MallkisDemoRegular-7BDLE.ttf'), // Load the font file
  });

  if (!fontsLoaded) {
    return null; // Return a loading indicator until fonts are loaded
  }

  return (
    <View style={styles.container}>
      <Image
        source={require('../assets/logo.png')} // Local image
        // source={{ uri: 'https://example.com/path/to/image.jpg' }} // Network image
        style={styles.image}
      />
      <Text style={styles.text}>PAWLOG</Text>
      <TouchableOpacity
        onPress={() => navigation.replace("SignUp")}
        style={[styles.button, styles.signUpButton]}
      >
        <Text style={styles.buttonText}>Sign Up</Text>
      </TouchableOpacity>
      <TouchableOpacity
        onPress={() => navigation.replace("LogIn")}
        style={[styles.button, styles.logInButton]}
      >
        <Text style={styles.buttonText}>Log In</Text>
      </TouchableOpacity>
      
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: GlobalStyles.colors.primary,
    justifyContent: "center",
    alignItems: "center",
  },
  text: {
    fontFamily: "mallkis",
    fontSize: 40,
    color: GlobalStyles.colors.black,
    margin: 10,
  },
  button: {
    padding: 10,
    borderRadius: 40,
    width: 280,
    height: 40,
    justifyContent: "center",
    alignItems: "center",
    margin: 5,
  },
  signUpButton: {
    backgroundColor: GlobalStyles.colors.secondary,
  },
  logInButton: {
    backgroundColor: GlobalStyles.colors.accent,
  },
  buttonText: {
    color: GlobalStyles.colors.white,
    fontSize: 13,
    fontWeight: "bold",
  },
});
