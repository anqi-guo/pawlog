import { StyleSheet, View } from "react-native";
import React from "react";
import Map from "../components/Walk/Map";

export default function WalkRecord({ navigation, route }) {
  return (
    <View style={{ flex: 1 }}>
      <Map params={route.params.data[0]} />
    </View>
  );
}