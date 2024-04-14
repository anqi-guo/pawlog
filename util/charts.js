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
import { GlobalStyles } from "./constants/styles";

const screenWidth = Dimensions.get("window").width;
const chartConfig = {
  color: (opacity = 1) => `rgba(26, 255, 146, ${opacity})`,
};
const colors = ["#f08080", "#ffd700", "#20b2aa", "#87ceeb", "#9370db"];

export function BarChartComponent({ data, title, color }) {
  const chartConfig = {
    backgroundGradientFrom: GlobalStyles.colors.light_grey, // Start background color
    backgroundGradientTo: GlobalStyles.colors.light_grey, // End background color
    color: (opacity = 1) => colors[color], // Color of the bars
    labelColor: (opacity = 1) => `rgba(0, 0, 0, 1)`,
    barPercentage: 0.7,
  };

  return (
    <View>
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

export function PieChartComponent(data) {
  if (data.data) {
    const convertedData = Object.entries(data.data).map(
      ([name, cost], index) => ({
        name: name,
        amount: cost,
        color: colors[index % colors.length],
      })
    );

    return (
      <View>
        <PieChart
          yAxisLabel="$"
          yAxisSuffix="k"
          data={convertedData}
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
  } else {
    return <Text>No data</Text>;
  }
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
