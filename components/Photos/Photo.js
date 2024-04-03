import React, { useState } from "react";
import { View, Text, Image, TouchableOpacity, StyleSheet } from "react-native";
import { useNavigation } from "@react-navigation/native";

const Photo = ({ photo }) => {
  const navigation = useNavigation();
  const [marked, setMarked] = useState(false);

  const handleMark = () => {
    // Navigate to Walk screen and pass the entire photo object
    navigation.navigate("Walk", { photo: photo });
    setMarked(true);
  };

  return (
    <View style={styles.photoContainer}>
      <Image source={{ uri: photo.imageUrl }} style={styles.image} />
      <Text>
        Latitude: {photo.location.latitude}, Longitude:{" "}
        {photo.location.longitude}
      </Text>
      <TouchableOpacity
        style={styles.button}
        onPress={handleMark}
        disabled={marked}
      >
        <Text style={styles.buttonText}>
          {marked ? "Marked" : "Mark on Map"}
        </Text>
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
