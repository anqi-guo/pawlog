import { StyleSheet, Text, View } from "react-native";
import ItemsList from "./ItemsList";
import ItemsSummery from "./ItemsSummery";

export default function ItemsOutPut({ costs, costsPeriod }) {
  return (
    <View>
      {/* <ItemsSummery costs={costs} period={costsPeriod} /> */}
      <ItemsList costs={costs} />
    </View>
  );
}

const styles = StyleSheet.create({});
