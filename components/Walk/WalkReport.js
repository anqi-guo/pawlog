import { StyleSheet, Text, View, Pressable } from "react-native";
import React, { useEffect, useState } from "react";
import { GlobalStyles } from "../../constants/styles";
import { database, auth } from "../../firebase-files/firebaseSetup";
import { collection, query, where, onSnapshot } from "firebase/firestore";
import { BarChart } from "react-native-gifted-charts";
import { getMonday, capitalizeFirstLetter } from "../../util/helper";

export default function WalkReport({ attribute }) {
  const [data, setData] = useState([]);
  const weekdays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  
  //get the most recent Monday for displaying weekly data
  function getMonday(d = new Date()) {
    const day = d.getDay();
    const diff = d.getDate() - day + (day === 0 ? -6 : 1); // adjust when day is Sunday
    return new Date(d.setDate(diff));
  }

  useEffect(() => {
    const startDate = getMonday();
    console.log("Monday is", startDate);
    const q = query(
      collection(database, "users", auth.currentUser.uid, "walkRecord"),
      where("startTime", ">=", startDate)
    );
    const unsubscribe = onSnapshot(q, (querySnapshot) => {
      const records = querySnapshot.docs.map((doc) => doc.data());
      const ungroupedData = records.map((item) => {
        return {
          label: weekdays[item.startTime.toDate().getDay()],
          value: item[attribute],
        };
      });
      const groupedData = groupData(ungroupedData);
      setData(groupedData);
    });
    return () => unsubscribe();
  }, []);

  function initializeWeekdaysArray() {
    return weekdays.map((day) => ({
      label: day,
      value: 0,
    }));
  }

  function groupData(inputData) {
    // Initialize an object to store cumulative distances by startDate
    const data = {};

    // Iterate over each item in the input data
    inputData.forEach((item) => {
      if (!data[item.label]) {
        data[item.label] = 0; // Initialize cumulative distance to zero for new startDate
      }
      data[item.label] += item.value; // Add distance to cumulative total for the startDate
    });

    const weeklyData = initializeWeekdaysArray();
    weeklyData.forEach((day, index) => {
      if (data[day.label]) {
        day.value = data[day.label];
      }
    });

    return weeklyData;
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        Weekly {capitalizeFirstLetter(attribute)} Report
      </Text>
      <BarChart
        barWidth={22}
        noOfSections={3}
        barBorderRadius={4}
        frontColor={GlobalStyles.colors.accent}
        data={data}
        yAxisThickness={0}
        xAxisThickness={0}
        focusBarOnPress={true}
        focusedBarConfig={{color: GlobalStyles.colors.secondary, thickness: 2}}
        disableScroll={true}
        renderTooltip={(item) => {
          return <Text>{item.value}</Text>;
        }}
        yAxisExtraHeight={20}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    marginHorizontal: 10,
    marginBottom: 10,
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 30,
    color: GlobalStyles.colors.dark_grey,
  },
});
