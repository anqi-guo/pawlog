import {
  StyleSheet,
  Text,
  View,
  Modal,
  TextInput,
  TouchableOpacity,
} from "react-native";
import React, { useState } from "react";
import { auth } from "../firebase-files/firebaseSetup";
import { EmailAuthProvider, 
  reauthenticateWithCredential, 
  deleteUser, 
  signOut } from "firebase/auth";
import { deleteUserFromDB } from "../firebase-files/firebaseHelper";

export default function CredentialInput({ visible, dismissModal }) {
  const email = auth.currentUser.email;
  const [password, setPassword] = useState("");

  async function submitHandler() {
    try {
      const userId = auth.currentUser.uid;
      await deleteUserFromDB(userId);

      //console.log("email:", email, "password:", password);
      const credential = EmailAuthProvider.credential(email, password);
      //console.log("credential:", credential);
      await reauthenticateWithCredential(auth.currentUser, credential);
      //console.log("result:", result);
      await deleteUser(auth.currentUser);
      //console.log("User deleted from Auth");
      await signOut (auth);
    } catch (err) {
      console.log("submitHandler error:", err);
    }
  }
  return (
    <Modal visible={visible} transparent animationType="slide">
      <View style={styles.modalContainer}>
        <Text>Enter your password to delete your account</Text>
        <TextInput
          style={styles.inputContainer}
          placeholder="Password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />
        <View style={styles.buttonContainer}>
          <TouchableOpacity onPress={submitHandler}>
            <Text>Submit</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={dismissModal}>
            <Text>Cancel</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
    justifyContent: "space-around",
    alignItems: "center",
    backgroundColor: "white",
    marginHorizontal: 20,
    marginVertical: 300,
  },
  inputContainer: {
    width: "80%",
    borderBottomWidth: 1,
    padding: 10,
  },
  buttonContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    width: "100%",
  },
});
