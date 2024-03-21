import { StyleSheet, Text, View } from "react-native";
import React from "react";
import ItemsOutPut from "../components/Items/ItemsOutPut";

export default function MySpending() {
  return <ItemsOutPut costsPeriod="Last 7 Days" />;
}

const styles = StyleSheet.create({});
