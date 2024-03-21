import { StyleSheet, Text, View } from "react-native";
import React from "react";
import MySpending from "./MySpending";

export default function Home() {
  return (
    <View>
      <Text>Home</Text>
      <MySpending />
    </View>
  );
}

const styles = StyleSheet.create({});
