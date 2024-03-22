import { StyleSheet, Text, View } from "react-native";
import React, { useContext } from "react";
import ItemsOutPut from "../components/Items/ItemsOutPut";
import { ItemsContext } from "../store/items-contex";
import { getDateMinusDays } from "../util/date";
import { PieChartComponent } from "../components/ChartComponent";

export default function MySpending() {
  const costsCtx = useContext(ItemsContext);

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
    <PieChartComponent oldData={recentItems} />
  );
}

const styles = StyleSheet.create({});
