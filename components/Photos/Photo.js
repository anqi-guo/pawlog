import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import * as Location from "expo-location";
import { deletePhoto } from "../../firebase-files/photoService";

const Photo = ({ photo, onDeleted }) => {
  const navigation = useNavigation();
  const [marked, setMarked] = useState(false);
  const [address, setAddress] = useState(""); // Add state for the address

  useEffect(() => {
    (async () => {
      // Ensure you have permission to use location services
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== "granted") {
        console.log("Permission to access location was denied");
        return;
      }

      // Perform reverse geocoding to fetch the address
      let results = await Location.reverseGeocodeAsync({
        latitude: photo.location.latitude,
        longitude: photo.location.longitude,
      });
      if (results.length > 0) {
        let { street, city, region, country } = results[0];
        let readableAddress = `${street ? street + ", " : ""}${
          city ? city + ", " : ""
        }${region ? region + ", " : ""}${country}`;
        setAddress(readableAddress);
      }
    })();
  }, [photo.location]);

  const handleMark = () => {
    // Navigate to Walk screen and pass the entire photo object
    navigation.navigate("Walk", { photo: photo });
    setMarked(true);
  };

  // Define the handleDelete function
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
