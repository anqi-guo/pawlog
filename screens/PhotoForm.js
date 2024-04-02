import { useCallback, useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
  Image,
} from "react-native";
import { Photo } from "../components/Photos/Photo";
import Button from "../components/UI/Button";
import ImagePicker from "../components/Photos/ImagePicker";

export default function PhotoForm({ route }) {
  const { imageUri, location } = route.params;
  const [selectedImage, setSelectedImage] = useState();
  //   const [pickedLocation, setPickedLocation] = useState();
  console.log(imageUri);
  function takeImageHandler(imageUri) {
    setSelectedImage(imageUri);
  }

  //   const pickLocationHandler = useCallback((location) => {
  //     setPickedLocation(location);
  //   }, []);

  function savePhotoHandler() {
    console.log("Save photo");
  }

  return (
    <View style={styles.form}>
      <View style={styles.imagePreview}>
        {imageUri && <Image style={styles.image} source={{ uri: imageUri }} />}
      </View>
      <Text>
        Latitude: {location?.latitude}, Longitude: {location?.longitude}
      </Text>
      <Button onPress={savePhotoHandler}>Add Photo</Button>
    </View>
  );
}

const styles = StyleSheet.create({
  form: {
    flex: 1,
    padding: 24,
  },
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
