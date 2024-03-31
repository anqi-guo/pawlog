import { StyleSheet, Text, View } from "react-native";
import React from "react";
import { GlobalStyles } from "../constants/styles";
import PhotosList from "../components/Photos/PhotosList";

export default function MyPhotos() {
  return (
    <View style={styles.container}>
      <PhotosList />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: GlobalStyles.colors.white,
    justifyContent: "center",
  },
});
