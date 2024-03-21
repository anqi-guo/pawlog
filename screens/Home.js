import { StyleSheet, Text, View, Button } from "react-native";
import { useNavigation } from "@react-navigation/native";

export default function Home() {
  const navigation = useNavigation();

  return (
    <View>
      <Text>Home</Text>
      <Button
        title="Go to My Spending"
        onPress={() => navigation.navigate("MySpending")}
      />
    </View>
  );
}

const styles = StyleSheet.create({});
