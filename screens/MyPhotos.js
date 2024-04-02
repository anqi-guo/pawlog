import React, { useEffect, useState } from "react";
import { View, Text, Image, ScrollView, StyleSheet } from "react-native";
import { getPhotos } from "../firebase-files/photoService";

const MyPhotos = () => {
  const [photos, setPhotos] = useState([]);

  // Fetch photos from the database
  useEffect(() => {
    const fetchPhotos = async () => {
      const fetchedPhotos = await getPhotos();
      setPhotos(fetchedPhotos);
    };

    fetchPhotos();
  }, []);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {photos.map((photo) => (
        <View key={photo.id} style={styles.photoContainer}>
          <Image source={{ uri: photo.imageUrl }} style={styles.image} />
          <Text>
            Latitude: {photo.location.latitude}, Longitude:{" "}
            {photo.location.longitude}
          </Text>
        </View>
      ))}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 10,
    alignItems: "center",
  },
  photoContainer: {
    marginBottom: 20,
  },
  image: {
    width: 200,
    height: 200,
  },
});

export default MyPhotos;
