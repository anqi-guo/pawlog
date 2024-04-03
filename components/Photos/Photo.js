import { View, Text, Image, StyleSheet } from "react-native";

const Photo = ({ photo }) => {
  return (
    <View style={styles.photoContainer}>
      <Image source={{ uri: photo.imageUrl }} style={styles.image} />
      <Text>
        Latitude: {photo.location.latitude}, Longitude:{" "}
        {photo.location.longitude}
      </Text>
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
});

export default Photo;
