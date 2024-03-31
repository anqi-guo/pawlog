import { StyleSheet, Text, View } from "react-native";
import React from "react";

export default function PhotoItem({ photo, onSelect }) {
  return (
    <Pressable onPress={onSelect}>
      <Image source={{ uri: photo.imageUri }} />
      <View>
        <Text>{photo.address}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({});
