import { StyleSheet, Text, View } from "react-native";
import moment from "moment";
import React, { useContext, useState, useEffect, useCallback } from "react";
import { useNavigation, useFocusEffect } from "@react-navigation/native";
import { GlobalStyles } from "../constants/styles";
import PressableButton from "../components/UI/PressableButton";
import { ButtonStyles } from "../constants/buttonStyles";
import IconButton from "../components/UI/IconButton";
import { getFirestore, collection, getDocs } from "firebase/firestore";

export default function Home() {
  const navigation = useNavigation();
  const [total, setTotal] = useState(0);
  const [weeklySpendRecords, setWeeklySpendRecords] = useState([]);
  const [weeklyWalkRecords, setWeeklyWalkRecords] = useState([]);

  const fetchRecords = useCallback(async () => {
    // Place fetchSpendRecords() and fetchWalkRecords() logic here
    await fetchSpendRecords();
    // await fetchWalkRecords(); Uncomment and define this function as needed
  }, []);

  // Use useFocusEffect to fetch data every time the screen is focused
  useFocusEffect(
    useCallback(() => {
      fetchRecords();
    }, [fetchRecords])
  );

  //filter to get past 7 days spending record
  // useEffect(() => {
  //   const fetchRecords = async () => {
  //     fetchSpendRecords();
  //     fetchWalkRecords();
  //   };
  //   fetchRecords();
  // }, []);

  async function fetchSpendRecords() {
    const db = getFirestore();
    const spendRecordCollectionRef = collection(db, "spendRecord");
    let totalPrice = 0;
    const snapshot = await getDocs(spendRecordCollectionRef);
    let dataArray = [];
    snapshot.forEach((doc) => {
      const data = doc.data();
      dataArray.push(data);
    });

    const filteredData = dataArray.filter((item) => {
      const itemDate = moment(item.date);
      const today = moment();
      const sevenDaysAgo = moment().subtract(7, "days"); //date range: 7 days include today

      return itemDate.isBetween(sevenDaysAgo, today, "day", "[]"); // '[]' includes start and end date
    });
    // console.log("dataArray666 = ", dataArray)
    // console.log("filteredData->", filteredData);
    // amount: item.amount,
    // name: item.title,
    // color: colors[index % colors.length]
    let group = {};
    filteredData.forEach((v) => {
      if (group[v.category]) {
        group[v.category].push(v);
      } else {
        group[v.category] = [];
        group[v.category].push(v);
      }
    });
    let needArr = [];
    for (let key in group) {
      let val = group[key];
      let amount = 0;
      val.forEach((v) => {
        amount += Number(v.price);
      });
      totalPrice += amount;
      needArr.push({
        amount,
        title: key,
      });
    }
    // console.log("needArr = ", needArr)
    // Update the state with the fetched records
    setWeeklySpendRecords(needArr);
    setTotal(totalPrice);
  }

  async function fetchWalkRecords() {}

  const spendReportHandler = () => {
    navigation.navigate("MySpending", weeklySpendRecords);
  };

  const walkReportHandler = () => {
    navigation.navigate("Walk Report", weeklyWalkRecords);
  };

  const findParkHandler = () => {
    return;
  };

  const findVetHandler = () => {
    return;
  };

  const findGroceryHandler = () => {
    return;
  };

  return (
    <View style={styles.container}>
      <Text>Home</Text>
      <View style={styles.summaryInfo}>
        <PressableButton
          onPressFunction={spendReportHandler}
          children="Spending Report"
          customStyle={ButtonStyles.saveButton}
        />
        <Text>${total}</Text>
        <PressableButton
          onPressFunction={walkReportHandler}
          children="Walk Report"
          customStyle={ButtonStyles.saveButton}
        />
      </View>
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
    justifyContent: "space-evenly",
    marginTop: 30,
    marginLeft: 15,
    marginRight: 10,
  },
  iconContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginBottom: 30,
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
});
