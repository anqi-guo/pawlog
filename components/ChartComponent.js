import { StyleSheet, Text, View, Dimensions } from 'react-native'
import React from 'react'
import {
  LineChart,
  BarChart,
  PieChart,
  ProgressChart,
  ContributionGraph,
  StackedBarChart
} from "react-native-chart-kit";

export function PieChartComponent({oldData}) {
  console.log(oldData);
  const colors = ["#f08080","#ffd700","#20b2aa","#87ceeb","#9370db"]
  const formattedData = oldData.map((item, index) => {
    return {
      amount: item.amount,
      name: item.title,
      color: colors[index % colors.length]
    };
  });

  const screenWidth = Dimensions.get("window").width;
  const chartConfig = {
    color: (opacity = 1) => `rgba(26, 255, 146, ${opacity})`,
  };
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
  )
}

const styles = StyleSheet.create({})