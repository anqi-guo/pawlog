import { StyleSheet, Text, View } from "react-native";
import React, { useContext } from "react";
import moment from "moment";
import ItemsOutPut from "../components/Items/ItemsOutPut";
import { getDateMinusDays } from "../util/date";
import { PieChartComponent } from "../components/ChartComponent";
import { GlobalStyles } from "../constants/styles";
import { getFirestore, collection, getDocs } from "firebase/firestore";
import { useState, useEffect } from "react";

const db = getFirestore();
const spendRecordCollectionRef = collection(db, "spendRecord");

export default function MySpending({ route }) {
  console.log("spending record = ", route.params);

  //return data in pie chart
  return (
    <View style={styles.container}>
      <Text style={styles.title}>My Spending this week</Text>
      <PieChartComponent oldData={route.params || []} />
    </View>
  );
}

/*   const costsCtx = useContext(ItemsContext);

  const recentItems = costsCtx.items.filter((item) => {
    const today = new Date();
    const date7DaysAgo = getDateMinusDays(today, 7);
    return item.date >= date7DaysAgo && item.date <= today;
  });

  return (
    // <ItemsOutPut
    //   costs={recentItems}
    //   costsPeriod="Last 7 Days"
    //   fallbackText="No expenses registered for the last 7 days."
    // />
    <View style={styles.container}>
      <PieChartComponent oldData={recentItems} />
    </View>

  );
  } 
    */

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
