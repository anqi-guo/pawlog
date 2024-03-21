import { StyleSheet, Text, View } from "react-native";
import { useNavigation } from "@react-navigation/native";
import ItemsOutPut from "../components/Items/ItemsOutPut";
import IconButton from "../components/UI/IconButton";

export default function Spend() {
  const navigation = useNavigation();

  function pressHandler() {
    navigation.navigate("AddItem");
  }

  return (
    <View>
      <ItemsOutPut costsPeriod="Total" />
      <IconButton icon="add" size={50} color="black" onPress={pressHandler} />
    </View>
  );
}

const styles = StyleSheet.create({});
