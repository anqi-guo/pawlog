import { StyleSheet, Text, View, Dimensions } from "react-native";
import React from "react";
import {
  LineChart,
  BarChart,
  PieChart,
  ProgressChart,
  ContributionGraph,
  StackedBarChart,
} from "react-native-chart-kit";

const screenWidth = Dimensions.get("window").width;
const chartConfig = {
  color: (opacity = 1) => `rgba(26, 255, 146, ${opacity})`,
};
const colors = ["#f08080", "#ffd700", "#20b2aa", "#87ceeb", "#9370db"];

export function BarChartComponent({ data, title, color }) {
  //console.log(data);
  const chartConfig = {
    backgroundGradientFrom: "#ffffff", // Start background color
    backgroundGradientTo: "#ffffff", // End background color
    color: (opacity = 1) => colors[color], // Color of the bars
    labelColor: (opacity = 1) => `rgba(0, 0, 0, 1)`,
    barPercentage: 0.7,
  };

  return (
    <View>
      <Text style={styles.title}>{title}</Text>
      <BarChart
        data={data}
        width={screenWidth}
        height={220}
        chartConfig={chartConfig}
        verticalLabelRotation={0}
        fromZero={true}
        showBarTops={true}
        showValuesOnTopOfBars={true}
        withHorizontalLabels={false}
        withInnerLines={false}
      />
    </View>
  );
}

export function PieChartComponent({ oldData }) {
  //console.log("pie chart old data", oldData);

  const formattedData = oldData.map((item, index) => {
    return {
      amount: item.amount,
      name: item.title,
      color: colors[index % colors.length],
    };
  });

  return (
    <View>
      <PieChart
        yAxisLabel="$"
        yAxisSuffix="k"
        data={formattedData}
        width={screenWidth}
        height={200}
        chartConfig={chartConfig}
        accessor={"amount"}
        backgroundColor={"transparent"}
        center={[10, 0]}
        absolute
      />
    </View>
  );
}

const styles = StyleSheet.create({
  title: {
    fontSize: 20,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 10,
    marginTop: 30,
  },
});
