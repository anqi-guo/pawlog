import { ScrollView, StyleSheet, Text, View } from "react-native";
//import moment from "moment";
import React, { useContext, useState, useEffect, useCallback } from "react";
import { useNavigation, useFocusEffect, useIsFocused } from "@react-navigation/native";
import { GlobalStyles } from "../constants/styles";
import PressableButton from "../components/UI/PressableButton";
import { ButtonStyles } from "../constants/buttonStyles";
import IconButton from "../components/UI/IconButton";
import { getFirestore, collection, getDocs } from "firebase/firestore";
import WalkReport from "../components/Walk/WalkReport";
import SpendReport from "../components/Spend/SpendReport";

export default function Home() {
  const navigation = useNavigation();
  const [focused, setFocused] = useState(false);
  const isFocused = useIsFocused();

  useFocusEffect(() => {
    if (!isFocused) {
      setFocused(true);
    }
  });
  function findParkHandler() {
    console.log("findParkHandler");
  }

  function findVetHandler() {
    console.log("findVetHandler");
  }

  function findGroceryHandler() {
    console.log("findGroceryHandler");
  }

  return (
    <View style={styles.container}>
      {isFocused && (
      <View style={styles.summaryInfo}>
        <View style={{ flex: 1 }}>
          <Text>Weekly Spend</Text>
          <SpendReport />
        </View>
        <View style={{ flex: 1 , marginTop:10}}>
          <Text>Weekly Walk</Text>
          <WalkReport />
        </View>
      </View>
      )}
      <View style={styles.iconContainer}>
        <View style={styles.iconWithLabel}>
          <IconButton
            icon="tree"
            size={60}
            color="#81b8a8"
            onPress={findParkHandler}
          />
          <Text style={styles.iconLabel}>Parks</Text>
        </View>
        <View style={styles.iconWithLabel}>
          <IconButton
            icon="hospital-o"
            size={60}
            color="#81b8a8"
            onPress={findVetHandler}
          />
          <Text style={styles.iconLabel}>Vet</Text>
        </View>
        <View style={styles.iconWithLabel}>
          <IconButton
            icon="shopping-basket"
            size={50}
            color="#81b8a8"
            onPress={findGroceryHandler}
          />
          <Text style={styles.iconLabel}>Groceries</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: GlobalStyles.colors.white,
    justifyContent: "center",
  },
  summaryInfo: {
    flex: 5,
    flexDirection: "column",
    alignItems:'center',
    justifyContent: "space-evenly",
    marginLeft: 15,
    marginRight: 10,
  },
  iconContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginVertical: 20,
  },
  iconWithLabel: {
    flexDirection: "column",
    justifyContent: "space-evenly",
    alignItems: "center",
  },
  iconLabel: {
    color: GlobalStyles.colors.secondary,
    fontWeight: "bold",
  },
  summaryText:{

  }
});
