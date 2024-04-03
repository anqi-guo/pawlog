import { StyleSheet, Text, View, TouchableOpacity, Image } from "react-native";
import React from "react";
import { GlobalStyles } from "../constants/styles";
import { auth } from "../firebase-files/firebaseSetup";
import { deleteUser, signOut } from "firebase/auth";

export default function MyProfile() {
  const displayName = auth.currentUser.displayName;
  const email = auth.currentUser.email;

  async function deleteHandler() {
    try {
      await deleteUser(auth.currentUser);
      await signOut(auth);
      console.log("User deleted");
    } catch (error) {
      console.log(error.message);
    }
  }

  async function signOutHandler() {
    try {
      await signOut(auth);
      console.log("User signed out");
    } catch (error) {
      console.log(error.message);
    }
  }

  return (
    <View style={styles.container}>
      <Image
        source={require("../assets/logo.png")} // Local image
        style={styles.imageStyle}
      />
      <View style={styles.infoContainer}>
        <Text style={styles.secondary_title}>User Name</Text>
        <Text style={styles.content}>{displayName}</Text>
        <Text style={styles.secondary_title}>Email</Text>
        <Text style={styles.content}>{email}</Text>
      </View>
      <View style={styles.buttonContainer}>
        <TouchableOpacity onPress={signOutHandler} style={styles.button}>
          <Text style={styles.buttonText}>Sign Out</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={deleteHandler} style={styles.button}>
          <Text style={styles.buttonText}>Delete User</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: GlobalStyles.colors.light_grey,
  },
  imageStyle: {
    alignSelf: "center",
    marginTop: 50,
    width: 300,
    height: 300,
    borderRadius: 100, // Make the image circular
  },
  infoContainer: {
    marginVertical: 10,
    marginHorizontal: 30,
  },
  secondary_title: {
    fontSize: 16,
    marginVertical: 10,
  },
  content: {
    backgroundColor: "white",
    padding: 10,
    fontSize: 16,
  },
  buttonContainer: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-evenly",
    marginBottom: 80,
  },
  button: {
    backgroundColor: GlobalStyles.colors.secondary,
    padding: 10,
    width: 100,
  },
  buttonText: {
    color: "white",
    textAlign: "center",
  },
});
