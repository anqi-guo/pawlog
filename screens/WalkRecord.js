import { StyleSheet, View } from "react-native";
import React from "react";
import Map from "../components/Walk/Map";
import { useRoute } from "@react-navigation/native";

export default function WalkRecord() {
  const route = useRoute();
  
  return (
    <View style={{ flex: 1 }}>
      <Map params={route.params.data[0]} />
    </View>
  );
}