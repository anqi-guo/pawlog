import { View, Text } from "react-native";
import { FlatList } from "react-native";
import Item from "./Item";

function renderExpenseItem({ item }) {
  return <Item {...item} />;
}

export default function ItemsList({ costs }) {
  return (
    <FlatList
      data={costs}
      renderItem={renderExpenseItem}
      keyExtractor={(item) => item.id}
    />
  );
}
