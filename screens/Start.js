import { StyleSheet, Text, View, Image, TouchableOpacity } from "react-native";
import React, { useCallback } from "react";
import { GlobalStyles } from "../constants/styles";
import { useFonts } from "expo-font";
import { useNavigation } from "@react-navigation/native";
import * as SplashScreen from 'expo-splash-screen';


export default function Start() {
  const [fontsLoaded, fontError] = useFonts({
    "Mallkis": require("../assets/fonts/MallkisDemoRegular-7BDLE.ttf"),
  });
  const navigation = useNavigation();

  const onLayoutRootView = useCallback(async () => {
    if (fontsLoaded || fontError) {
      await SplashScreen.hideAsync();
    }
  }, [fontsLoaded, fontError]);

  if (!fontsLoaded && !fontError) {
    return null;
  }

  return (
    <View style={styles.container} onLayout={onLayoutRootView}>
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
    fontFamily: "Mallkis",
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
