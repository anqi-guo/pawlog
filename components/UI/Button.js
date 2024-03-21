import { Pressable, StyleSheet, Text, View } from "react-native";
import React from "react";

export default function Button({ children, onPress, mode, style }) {
  return (
    <View>
      <Pressable onPress={onPress}>
        <View>
          <Text>{children}</Text>
        </View>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({});
