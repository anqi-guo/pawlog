import { StyleSheet, Text, View, TouchableOpacity } from "react-native";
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
      <View style={styles.infoContainer}>
        <Text style={styles.secondary_title}>User Name: {displayName}</Text>
        <Text style={styles.secondary_title}>Email: {email}</Text>
      </View>
      <View style={styles.buttonContainer}>
        <TouchableOpacity onPress={signOutHandler}>
          <Text>Sign Out</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={deleteHandler}>
          <Text>Delete User</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: GlobalStyles.colors.white,
    justifyContent: "center",
  },
  infoContainer: {
    flex: 5,
    flexDirection: "column",
    justifyContent: "space-arond",
    marginTop: 30,
    marginLeft: 15,
    marginRight: 10,
  },
  secondary_title: {
    fontSize: 16,
    color: GlobalStyles.colors.dark_grey,
    fontWeight: "bold",
    marginBottom: 10,
    marginLeft: 4,
  },
  buttonContainer: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
    marginBottom: 80,
  },
});
