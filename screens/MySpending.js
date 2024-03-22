import { StyleSheet, Text, View } from "react-native";
import React, { useContext } from "react";
import ItemsOutPut from "../components/Items/ItemsOutPut";
import { ItemsContext } from "../store/items-contex";
import { getDateMinusDays } from "../util/date";
import { PieChartComponent } from "../components/ChartComponent";
import { GlobalStyles } from "../constants/styles";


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
    <View style={styles.container}>
      <PieChartComponent oldData={recentItems} />
    </View>

  );
    
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: GlobalStyles.colors.primary,
    justifyContent: 'center',
  },
});