import { Alert, Image, StyleSheet, Text, View } from "react-native";
import {
  launchCameraAsync,
  useCameraPermissions,
  PermissionStatus,
} from "expo-image-picker";
import { useState } from "react";

import OutlinedButton from "../UI/OutlinedButton";

function ImagePicker({ onTakeImage }) {
  const [pickedImage, setPickedImage] = useState();

  const [cameraPermissionInformation, requestPermission] =
    useCameraPermissions();

  async function verifyPermissions() {
    console.log(cameraPermissionInformation.status);
    if (cameraPermissionInformation.status === PermissionStatus.UNDETERMINED) {
      const permissionResponse = await requestPermission();

      return permissionResponse.granted;
    }

    if (cameraPermissionInformation.status === PermissionStatus.DENIED) {
      Alert.alert(
        "Insufficient Permissions!",
        "You need to grant camera permissions to use this app."
      );
      return false;
    }

    return true;
  }

  async function takeImageHandler() {
    const hasPermission = await verifyPermissions();

    if (!hasPermission) {
      return;
    }

    const image = await launchCameraAsync({
      allowsEditing: true,
      quality: 0.5, //preventing image to be too large
    });
    console.log(image);

    if (!image.cancelled && image.assets && image.assets.length > 0) {
      const uri = image.assets[0].uri;
      setPickedImage(uri);
      onTakeImage(uri);
      // Note: Logging pickedImage here will still show the previous state.
    }
  }

  //   let imagePreview = <Text>No image taken yet.</Text>;

  //   if (pickedImage) {
  //     imagePreview = <Image style={styles.image} source={{ uri: pickedImage }} />;
  //   }

  return (
    <View>
      <View style={styles.imagePreview}>
        {pickedImage ? (
          <Image
            style={styles.image}
            source={{
              uri: pickedImage,
            }}
          />
        ) : (
          <Text>No image.</Text>
        )}
      </View>
      <OutlinedButton icon="camera" onPress={takeImageHandler}>
        Take Image
      </OutlinedButton>
    </View>
  );
}

export default ImagePicker;

const styles = StyleSheet.create({
  imagePreview: {
    width: "100%",
    height: 200,
    marginVertical: 8,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f0f0f0",
    borderRadius: 4,
    overflow: "hidden",
  },
  image: {
    width: "100%",
    height: "100%",
  },
});
