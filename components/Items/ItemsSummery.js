import { StyleSheet, Text, View } from "react-native";
import React from "react";

export default function ItemsSummery({ costs, period }) {
  const costsSum = costs.reduce((sum, cost) => {
    return sum + cost.amount;
  }, 0);
  return (
    <View>
      <Text>{period}</Text>
      <Text>${costsSum.toFixed(2)}</Text>
    </View>
  );
}

const styles = StyleSheet.create({});
