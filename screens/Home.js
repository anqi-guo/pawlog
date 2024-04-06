import { StyleSheet, Text, View } from "react-native";
import React, { useState } from "react";
import { GlobalStyles } from "../constants/styles";
import WalkReport from "../components/Walk/WalkReport";
import SpendReport from "../components/Spend/SpendReport";
import Weather from "../components/Weather";

export default function Home() {

  return (
    <View style={styles.container}>
      <Weather />
      <View style={styles.summaryInfo}>
        <View style={{ flex: 1 }}>
          <Text style={styles.titleItem}>Weekly Report</Text>
          <SpendReport />
        </View>
        <View style={{ flex: 1, marginTop: 10 }}>
          <Text style={styles.titleItem}>Weekly Walk</Text>
          <WalkReport />
        </View>
      </View>
     </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: GlobalStyles.colors.white,
    justifyContent: "center",
  },
  summaryInfo: {
    flex: 5,
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "space-evenly",
    marginLeft: 15,
    marginRight: 10,
  },
  iconContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginVertical: 20,
  },
  iconWithLabel: {
    flexDirection: "column",
    justifyContent: "space-evenly",
    alignItems: "center",
  },
  iconLabel: {
    color: GlobalStyles.colors.secondary,
    fontWeight: "bold",
  },
  titleItem: {
    fontWeight: "bold",
    fontSize: GlobalStyles.fontSizes.large,
    alignSelf: "center",
    margin: 10,

  },
});
