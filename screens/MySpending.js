import { StyleSheet, Text, View } from "react-native";
import React, { useContext } from "react";
import moment from "moment";
import ItemsOutPut from "../components/Items/ItemsOutPut";
import { getDateMinusDays } from "../util/date";
import { PieChartComponent } from "../components/ChartComponent";
import { GlobalStyles } from "../constants/styles";
import { getFirestore, collection, getDocs } from "firebase/firestore";
import { useState, useEffect } from "react";
import { getSpendRecordsFromLastWeek } from "../firebase-files/firebaseHelper";

const db = getFirestore();
const spendRecordCollectionRef = collection(db, "spendRecord");

export default function MySpending({ route }) {
  // console.log("spending record = ", route.params);

  //return data in pie chart
  return (
    <View style={styles.container}>
      <Text style={styles.title}>My Spending this week</Text>
      <PieChartComponent oldData={route.params || []} />
    </View>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: GlobalStyles.colors.white,
    justifyContent: "center",
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 10,
    marginTop: 30,
  },
});
