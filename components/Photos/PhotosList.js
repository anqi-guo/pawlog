import { StyleSheet, Text, View } from "react-native";
import React from "react";
import { FlatList } from "react-native-gesture-handler";
import PhotoItem from "./PhotoItem";

export default function PhotosList({ photos }) {
  if (!photos || photos.length === 0) {
    return (
      <View style={styles.container}>
        <Text>No photos found. Maybe start adding some!</Text>
      </View>
    );
  }
  return (
    <FlatList
      data={photos}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => <PhotoItem place={item} />}
    />
  );
}

const styles = StyleSheet.create({});
