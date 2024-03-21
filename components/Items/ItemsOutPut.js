import { StyleSheet, Text, View } from "react-native";
import ItemsList from "./ItemsList";
import ItemsSummery from "./ItemsSummery";

const DUMMY_COSTS = [
  { id: "e1", title: "Clothing", amount: 99.99, date: new Date("2024-01-09") },
  { id: "e2", title: "Toy", amount: 49.99, date: new Date("2024-02-23") },
  { id: "e3", title: "Food", amount: 79.99, date: new Date("2024-03-02") },
  {
    id: "e4",
    title: "Grooming",
    amount: 299.99,
    date: new Date("2024-03-09"),
  },
  { id: "e5", title: "Health", amount: 799.99, date: new Date("2024-03-12") },
];

export default function ItemsOutPut({ costs, costsPeriod }) {
  return (
    <View>
      <ItemsSummery costs={DUMMY_COSTS} period={costsPeriod} />
      <ItemsList costs={DUMMY_COSTS} />
    </View>
  );
}

const styles = StyleSheet.create({});
