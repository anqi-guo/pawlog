import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Image,
  TouchableHighlight,
  TouchableWithoutFeedback,
} from "react-native";
import React, { useState, useEffect } from "react";
import { GlobalStyles } from "../../util/constants/styles";
import { auth } from "../../firebase-files/firebaseSetup";
import { updateProfile } from "firebase/auth";
import PressableButton from "../../util/UI/PressableButton";
import { ButtonStyles } from "../../util/constants/buttonStyles";
import { deleteFromDB } from "../../firebase-files/firebaseHelper";
import * as ImagePicker from "expo-image-picker";
import { useNavigation } from "@react-navigation/native";
import { writeProfilePhotoToDB } from "../../firebase-files/firebaseHelper";
import CredentialInput from "../../components/profile/CredentialInput";
import { deleteUser } from "firebase/auth";
import { cancelAllScheduledNotificationsAsync } from "expo-notifications";
import { Ionicons } from '@expo/vector-icons';
import { MaterialIcons } from '@expo/vector-icons';

export default function MyProfile() {
  const displayName = auth.currentUser.displayName;
  const email = auth.currentUser.email;
  const [image, setImage] = useState(auth.currentUser.photoURL);
  const navigation = useNavigation();
  const [modalVisible, setModalVisible] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    setIsAuthenticated(false);
    console.log("isAuthenticated set to false");
  }, []);

  function pressImageHandler() {
    uploadImage();
  }

  function longPressImageHandler() {
    if (image) {
      removeImage();
    }
  }

  const uploadImage = async () => {
    try {
      await ImagePicker.requestMediaLibraryPermissionsAsync();
      const result = await ImagePicker.launchImageLibraryAsync({
        allowsEditing: true,
        aspect: [1, 1],
        quality: 1,
      });
      if (!result.canceled) {
        setImage(result.assets[0].uri);
      }
    } catch (error) {
      console.log(error.message);
      alert("Failed to upload image");
    }
  };

  const removeImage = () => {
    try {
      setImage(null);
    } catch (error) {
      console.log(error.message);
    }
  };

  async function deleteHandler() {
    if (!isAuthenticated) {
      setModalVisible(true);
      return;
    } else {
      try {
        // cancel all scheduled notifications
        await cancelAllScheduledNotificationsAsync();
        console.log("Notifications cancelled");
        // delete user from database
        await deleteFromDB();
        // delete user from auth
        deleteUser(auth.currentUser);
        console.log("User deleted from Auth");
        // signOut(auth);
        // console.log("User signed out");
      } catch (error) {
        console.log(error.message);
      }
    }
  }

  async function updateHandler() {
    try {
      navigation.goBack();
      const photoURL = await writeProfilePhotoToDB(image);
      await updateProfile(auth.currentUser, { photoURL: photoURL });
    } catch (error) {
      console.log(error.message);
    }
  }

  return (
    <View style={styles.container}>
      <CredentialInput
        visible={modalVisible}
        dismissModal={() => setModalVisible(false)}
        reauthenticateUser={() => setIsAuthenticated(true)}
      />
      <View>
      <TouchableWithoutFeedback 
        onPress={pressImageHandler}
        onLongPress={longPressImageHandler}
      >
        <Image
          source={image ? { uri: image } : require("../../assets/logo.png")}
          style={styles.imageStyle}
        />
      </TouchableWithoutFeedback>
      </View>
      <View style={styles.infoContainer}>
        <Text style={styles.secondary_title}>User Name</Text>
        <Text style={styles.content}>{displayName}</Text>
        <Text style={styles.secondary_title}>Email</Text>
        <Text style={styles.content}>{email}</Text>
      </View>
      <View style={styles.buttonContainer}>
        <PressableButton
          customStyle={ButtonStyles.saveButton}
          onPressFunction={updateHandler}
          children={"Update"}
        />
        <PressableButton
          customStyle={ButtonStyles.cancelButton}
          onPressFunction={deleteHandler}
          children={"Delete"}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  imageStyle: {
    alignSelf: "center",
    marginTop: 50,
    width: 250,
    height: 250,
    borderRadius: 100, // Make the image circular
  },
  infoContainer: {
    marginVertical: 10,
    marginHorizontal: 30,
  },
  secondary_title: {
    fontSize: 16,
    marginVertical: 10,
    color: GlobalStyles.colors.dark_grey,
    fontWeight: "bold",
  },
  content: {
    backgroundColor: "white",
    padding: 10,
    fontSize: 14,
    color: GlobalStyles.colors.dark_grey,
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
    width: 120,
  },
  buttonText: {
    color: "white",
    textAlign: "center",
  },
});
