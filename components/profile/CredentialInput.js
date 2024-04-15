import {
  StyleSheet,
  Text,
  View,
  Modal,
  TextInput,
  TouchableOpacity,
  Dimensions,
  ScrollView,
} from "react-native";
import React, { useState } from "react";
import { auth } from "../../firebase-files/firebaseSetup";
import {
  EmailAuthProvider,
  reauthenticateWithCredential,
  deleteUser,
  signOut,
} from "firebase/auth";
import { deleteFromDB } from "../../firebase-files/firebaseHelper";
import { cancelAllScheduledNotificationsAsync } from "expo-notifications";

export default function CredentialInput({ visible, dismissModal }) {
  const email = auth.currentUser.email;
  const [password, setPassword] = useState("");

  async function validatePassword() {
    try {
      const credential = EmailAuthProvider.credential(email, password);
      await reauthenticateWithCredential(auth.currentUser, credential);
      return true;
    } catch (err) {
      if (err.code === "auth/wrong-password") {
        alert("Wrong password");
      } else if (err.code === "auth/missing-password") {
        alert("Please enter your password");
      } else {
        alert("checkPassword error");
        console.log("checkPassword error:", err.code);
      }
    }
  }

  async function submitHandler() {
    try {
      const credential = EmailAuthProvider.credential(email, password);
      await reauthenticateWithCredential(auth.currentUser, credential);
      console.log("User reauthenticated");
      //await signOut(auth);
    } catch (err) {
      if (err.code === "auth/wrong-password") {
        alert("Wrong password");
      } else if (err.code === "auth/missing-password") {
        alert("Please enter your password");
      } else {
        alert("submitHandler error");
        console.log("submitHandler error:", err.code);
      }
    }
    // if (await validatePassword()) {
    //   try {
    //     await deleteFromDB();
    //     //await cancelAllScheduledNotificationsAsync();
    //     //await signOut(auth);
    //     //await deleteUser(auth.currentUser);
    //     console.log("User deleted from Auth");
    //   } catch (err) {
    //     console.log("submitHandler error:", err);
    //   }
    // }
  }
  return (
    <Modal visible={visible} transparent animationType="slide">
      <ScrollView>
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
      </ScrollView>
    </Modal>
  );
}

const { width, height } = Dimensions.get("window");

const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
    justifyContent: "space-around",
    alignItems: "center",
    backgroundColor: "white",
    marginHorizontal: 20,
    paddingVertical: 30,
    paddingHorizontal: 10,
    height: height * 0.3,
    marginTop: height * 0.2,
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
