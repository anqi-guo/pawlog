import { Pressable, StyleSheet, Text, View } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { getFormattedDate } from "../../util/date";

export default function Item({ id, title, amount, date }) {
  const navigation = useNavigation();

  function pressHandler() {
    navigation.navigate("AddItem", { itemId: id });
  }

  return (
    <Pressable onPress={pressHandler}>
      <View>
        <Text>{title}</Text>
        <Text>{getFormattedDate(date)}</Text>
      </View>
      <View>
        <Text>{amount.toFixed(2)}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({});
