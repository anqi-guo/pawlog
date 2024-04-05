import { StyleSheet, Text, View } from "react-native";
import { useState, useEffect } from "react";
import { PieChartComponent } from "../../util/charts";
import { GlobalStyles } from "../../constants/styles";
import { getRecordsFromLastWeek } from "../../firebase-files/firebaseHelper";

export default function SpendReport() {
  const [data, setData] = useState([]);

  // Fetch spend records from the last week
  useEffect(() => {
    const fetchRecords = async () => {
      const records = await getRecordsFromLastWeek("spendRecord", "date");
      const formattedData = records.map((item) => {
        return {
          category: item.category,
          amount: item.price,
        };
      });

      const groupedData = groupData(formattedData);
      setData(groupedData);
    };
    fetchRecords();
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
      <PieChartComponent data={data} />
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
