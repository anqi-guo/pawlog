import React, { useState } from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import { deletePhoto } from "../../firebase-files/photoService";
import useAddress from "../../util/useAddress";

const Photo = ({ photo, onDeleted }) => {
  const navigation = useNavigation();
  const [marked, setMarked] = useState(false);
  const address = useAddress(photo.location.latitude, photo.location.longitude);

  // Function to mark the photo on the map
  const handleMark = () => {
    // Navigate to Walk screen and pass the entire photo object
    navigation.navigate("Walk", { photo: photo });
    setMarked(true);
  };

  // Function to delete the photo
  const handleDelete = async () => {
    try {
      await deletePhoto(photo.id); // Call deletePhoto with the photo's ID
      Alert.alert("Deleted", "The photo has been deleted successfully.", [
        { text: "OK", onPress: () => onDeleted(photo.id) }, // Call the onDeleted function passed as a prop
      ]);
    } catch (error) {
      Alert.alert("Error", "Failed to delete the photo.");
    }
  };

  return (
    <View style={styles.photoContainer}>
      <Image source={{ uri: photo.imageUrl }} style={styles.image} />
      <Text>{address || "Resolving address..."}</Text>
      <TouchableOpacity
        style={styles.button}
        onPress={handleMark}
        disabled={marked}
      >
        <Text style={styles.buttonText}>
          {marked ? "Marked" : "Mark on Map"}
        </Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.button} onPress={handleDelete}>
        <Text style={styles.buttonText}>Delete</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  photoContainer: {
    marginBottom: 20,
    alignItems: "center",
  },
  image: {
    width: 200,
    height: 200,
  },
  button: {
    marginTop: 10,
    backgroundColor: "blue",
    padding: 10,
    borderRadius: 5,
  },
  buttonText: {
    color: "white",
  },
});

export default Photo;
