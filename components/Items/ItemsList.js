import { StyleSheet, Text, View, FlatList, Alert } from "react-native";
import React, { useEffect, useState } from "react";
import { GlobalStyles } from "../../constants/styles";
import SpendLabel from "../../components/Reuseable/SpendLabel";
import { useNavigation } from "@react-navigation/native";
import { collection, onSnapshot } from "firebase/firestore";
import { database } from "../../firebase-files/firebaseSetup";
import PressableButton from "../UI/PressableButton";
import moment from "moment";

//Component for detailed info about an activity on "All Activities" and "Sepcial Activities" screen
export default function ItemList({ type }) {
  const navigation = useNavigation();
  const [spendRecord, setSpendRecord] = useState([]);

  useEffect(() => {
    // set up a listener to get realtime data from firestore - only after the first render
    onSnapshot(collection(database, "spendRecord"), (querySnapshot) => {
      if (querySnapshot.empty) {
        Alert.alert("You need to add something");
        return;
      }
      // loop through this querySnapshot (forEach) => a bunch of docSnapshot
      // call .data() on each documentsnapshot
      let newArray = [];
      querySnapshot.forEach((doc) => {
        // update this to also add id of doc to the newArray
        newArray.push({ ...doc.data(), id: doc.id });
        // store this data in a new array
      });
      // Sort the newArray by date with the most recent date first
      newArray.sort((a, b) => {
        // Convert the date strings to moment objects for comparison
        const momentA = moment(a.date, "ddd MMM DD YYYY"); // Adjust the format if your date format is different
        const momentB = moment(b.date, "ddd MMM DD YYYY");
        return momentB - momentA; // For descending order
      });
      console.log("Sorted newArray--> ", newArray);
      //updating the goals array with the new array
      setSpendRecord(newArray);
    });
  }, []);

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
