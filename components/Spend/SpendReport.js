import { StyleSheet, Text, View } from "react-native";
import { useState, useEffect } from "react";
import { PieChartComponent } from "../../util/charts";
import { GlobalStyles } from "../../constants/styles";
import { database, auth } from "../../firebase-files/firebaseSetup";
import { collection, query, where, onSnapshot } from "firebase/firestore";
import { getMonday } from "../../util/helper";

export default function SpendReport() {
  const [data, setData] = useState([]);

  //get the most recent Monday for displaying weekly data
  function getMonday(d = new Date()) {
    const day = d.getDay();
    const diff = d.getDate() - day + (day === 0 ? -6 : 1); // adjust when day is Sunday
    return new Date(d.setDate(diff));
  }

  useEffect(() => {
    const startDate = getMonday();
    const q = query(
      collection(database, "users", auth.currentUser.uid, "spendRecord"),
      where("date", ">=", startDate)
    );
    const unsubscribe = onSnapshot(
      q,
      (querySnapshot) => {
        const records = querySnapshot.docs.map((doc) => doc.data());
        const formattedData = records.map((item) => {
          return {
            category: item.category,
            amount: item.price,
          };
        });

        const groupedData = groupData(formattedData);
        setData(groupedData);
      },
      (error) => {
        console.log("Error fetching spend records:", error);
      }
    );
    return () => unsubscribe();
  }, []);

  // Group the data by category
  function groupData(data) {
    const groupedData = {};

    data.forEach((item) => {
      if (!groupedData[item.category]) {
        groupedData[item.category] = 0; // Initialize amount to 0 for each category
      }
      groupedData[item.category] += item.amount; // Accumulate the amount for each category
    });

    return groupedData;
  }
  // console.log("spend report:",data)
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Weekly Spend Report</Text>
      <PieChartComponent data={data} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: GlobalStyles.colors.white,
    justifyContent: "center",
    alignItems:'center',
    marginHorizontal: 10,
    marginTop: 10,
    marginBottom: 10,
    borderRadius: 10,
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 10,
    color:GlobalStyles.colors.dark_grey,
  },
});
