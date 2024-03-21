import { StyleSheet, Text, TextInput, View } from "react-native";

export default function ItemForm() {
  return (
    <View>
      <Text>Category</Text>
      <TextInput label="Category" />
      <Text>Spend(dollar)</Text>
      <TextInput label="Spend(dollar)" />
      <Text>Date</Text>
      <TextInput label="Date" />
    </View>
  );
}

const styles = StyleSheet.create({});
