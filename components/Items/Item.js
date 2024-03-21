import { Pressable, StyleSheet, Text, View } from "react-native";
import React from "react";

export default function Item({ title, amount, date }) {
  // Convert the date to a more readable string format
  const dateString = date.toLocaleDateString();
  return (
    <Pressable>
      <View>
        <Text>{title}</Text>
        <Text>{dateString}</Text>
      </View>
      <View>
        <Text>{amount}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({});
