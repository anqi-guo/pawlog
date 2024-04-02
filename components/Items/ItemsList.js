import { StyleSheet, Text, View, FlatList, Alert } from "react-native";
import React, { useEffect, useState } from "react";
import { GlobalStyles } from "../../constants/styles";
import SpendLabel from "../../components/Reuseable/SpendLabel";
import PressableButton from "../UI/PressableButton";
import { getAllSpendRecords } from "../../firebase-files/firebaseHelper";
import {
  useFocusEffect,
  useIsFocused,
  useNavigation,
} from "@react-navigation/native";

//Component for detailed info about an activity on "All Activities" and "Sepcial Activities" screen
export default function ItemList() {
  const navigation = useNavigation();
  const [spendRecord, setSpendRecord] = useState([]);
  const [focused, setFocused] = useState(false);
  const isFocused = useIsFocused();

  //useEffect to fetch all the spend records from the database
  useEffect(() => {
    fetchSpendRecords();
  }, []);

  //useFocusEffect to fetch all the spend records from the database
  useFocusEffect(() => {
    if (!isFocused) {
      setFocused(true);
      fetchSpendRecords();
    }
  });

  //function to fetch all the spend records from the database
  const fetchSpendRecords = async () => {
    const spends = await getAllSpendRecords();
    const formattedSpends = spends.map((spend) => ({
      id: spend.id,
      category: spend.category,
      date: spend.date.toDate().toDateString(),
      price: spend.price,
    }));
    setSpendRecord(formattedSpends);
  };

  const renderItem = ({ item }) => {
    return (
      <PressableButton
        listBtn
        onPressFunction={() => {
          navigation.navigate("EditItem", item);
        }}
        customStyle={styles.container}
      >
        <View style={styles.activityContainer}>
          <Text style={styles.activityText}>{item.category}</Text>
        </View>

        <View style={styles.activitiesRightContainer}>
          <View style={styles.dateAndTimeContainer}>
            <SpendLabel
              content={item.date}
              selfStyle={styles.dateAndTimeText}
            />
          </View>

          <View style={styles.dateAndTimeContainer}>
            <SpendLabel
              content={`$${item.price}`}
              selfStyle={styles.dateAndTimeText}
            />
          </View>
        </View>
      </PressableButton>
    );
  };

  return (
    <FlatList
      data={spendRecord}
      renderItem={renderItem}
      keyExtractor={(item) => item.id}
    />
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "space-between",
    padding: GlobalStyles.paddings.small,
    alignItems: "center",
    backgroundColor: GlobalStyles.colors.primary,
    flexDirection: "row",
    borderRadius: 10,
    marginBottom: 5,
    // marginLeft: 10,
    // marginRight: 10,
    marginTop: 30,
  },
  activitiesRightContainer: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
    justifyContent: "flex-end",
  },
  activityContainer: {
    // flex: 1,
    borderRadius: 5,
  },
  dateAndTimeContainer: {
    backgroundColor: "white",
    padding: GlobalStyles.paddings.extraSmall,
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "center",
    marginLeft: 5,
  },
  activityText: {
    color: GlobalStyles.colors.secondary,
    fontSize: GlobalStyles.fontSizes.extraLarge,
    padding: GlobalStyles.paddings.small,
    margin: 5,
    fontWeight: "bold",
  },
  icon: {
    padding: GlobalStyles.paddings.smallest,
    marginRight: 2,
  },
  dateAndTimeText: {
    fontWeight: "bold",
    fontSize: GlobalStyles.fontSizes.normal,
    color: GlobalStyles.colors.secondary,
    marginRight: 5,
  },
});
