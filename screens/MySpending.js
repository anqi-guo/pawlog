import { StyleSheet, Text, View } from "react-native";
import React, { useContext } from "react";
import ItemsOutPut from "../components/Items/ItemsOutPut";
import { getDateMinusDays } from "../util/date";
import { PieChartComponent } from "../components/ChartComponent";
import { GlobalStyles } from "../constants/styles";
import { getFirestore, collection, getDocs } from "firebase/firestore";
import { useState, useEffect } from "react";

const db = getFirestore();
const spendRecordCollectionRef = collection(db, "spendRecord");

export default function MySpending() {
  const [weeklySpendRecords, setWeeklySpendRecords] = useState([]);

//filter to get past 7 days spending record
  useEffect(() => {
    const fetchRecords = async () => {
      const today = new Date();
      console.log(today);
      const sevenDaysAgo = new Date(today.setDate(today.getDate() - 7));
  
      const snapshot = await getDocs(spendRecordCollectionRef);
      const tempSpendRecords = [];
      snapshot.forEach(doc => {
        const data = doc.data();
        const itemDate = new Date(data.date);
        if (itemDate >= sevenDaysAgo && itemDate <= today) {
          tempSpendRecords.push(data);
        }
      });
      console.log("tempspendreord->", tempSpendRecords); 
      // Update the state with the fetched records
      setWeeklySpendRecords(tempSpendRecords);
    };
    fetchRecords();
  }, []);

//return data in pie chart
  return (
    <View style={styles.container}>
    <PieChartComponent oldData={weeklySpendRecords} />
  </View> )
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
    backgroundColor: GlobalStyles.colors.primary,
    justifyContent: 'center',
  },
});