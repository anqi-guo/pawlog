import { StyleSheet, Text, View } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { useContext } from "react";
import ItemsOutPut from "../components/Items/ItemsOutPut";
import IconButton from "../components/UI/IconButton";
import { ItemsContext } from "../store/items-contex";

export default function Spend() {
  const navigation = useNavigation();
  const costsCtx = useContext(ItemsContext);

  function pressHandler() {
    navigation.navigate("AddItem");
  }

  return (
    <View>
      <ItemsOutPut costs={costsCtx.items} costsPeriod="Total" />
      <IconButton icon="add" size={50} color="black" onPress={pressHandler} />
    </View>
  );
}

const styles = StyleSheet.create({});
