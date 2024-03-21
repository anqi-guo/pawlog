import { StyleSheet, Text, View } from "react-native";
import React, { useLayoutEffect } from "react";

export default function AddItem({ route, navigation }) {
  const editedId = route.params?.itemId;
  const isEditing = !!editedId;

  useLayoutEffect(() => {
    navigation.setOptions({ title: isEditing ? "Edit Item" : "Add An Item" });
  }, [navigation, isEditing]);

  return (
    <View>
      <Text>AddItem</Text>
    </View>
  );
}

const styles = StyleSheet.create({});
