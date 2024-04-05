import {
  StyleSheet,
  Text,
  View,
  FlatList,
  TouchableOpacity,
} from "react-native";
import React, { useEffect, useState } from "react";
import { useNavigation } from "@react-navigation/native";
import { onSnapshot, collection, doc } from "firebase/firestore";
import { database, auth } from "../firebase-files/firebaseSetup";
import { GlobalStyles } from "../constants/styles";

export default function MyWalks() {
  const [myWalks, setMyWalks] = useState([]);
  const navigation = useNavigation();

  useEffect(() => {
    const unsubscribe = onSnapshot(collection(doc(database, "users", auth.currentUser.uid), "walkRecord"), 
      (snapshot) => { 
        const formattedData = snapshot.docs
          .map((doc) => {
            const { distance, duration, positions, startTime, endTime, photoWalkId } = doc.data();
            return {
              id: doc.id,
              distance,
              duration,
              positions,
              startTime: startTime.toDate(),
              endTime,
              photoWalkId
            };
          })
          .sort((a, b) => b.startTime.getTime() - a.startTime.getTime());
          const formattedWalks = formattedData.map(walk => ({
            ...walk,
            startTime: walk.startTime.toLocaleString(),
            endTime: walk.endTime.toDate().toLocaleString()
          }));
          setMyWalks(formattedWalks);
      },
      (error) => console.log(error.message) 
    );
    return () => unsubscribe();
  }, []);

  // Function to handle press on a walk record
  const pressHandler = (walkId) => {
    //console.log("walkId = ", walkId);
    navigation.navigate("Walk Record", {
      data: myWalks.filter((walk) => walk.id === walkId),
    });
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={myWalks}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            onPress={() => pressHandler(item.id)}
            style={styles.walkItem}
          >
            <Text style={styles.headerText}>{item.startTime}</Text>
            <Text style={styles.text}>Duration: {item.duration} minutes</Text>
            <Text style={styles.text}>Distance: {item.distance} meters</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  walkItem: {
    padding: 10,
    borderRadius: 10,
    backgroundColor: GlobalStyles.colors.white,
    marginHorizontal: 10,
    marginTop: 10,
  },
  headerText: {
    fontSize: 20,
    color: GlobalStyles.colors.secondary,
    fontWeight: "bold",
    marginHorizontal: 5,
    marginBottom: 10,
  },
  text: {
    fontSize: 16,
    color: GlobalStyles.colors.secondary,
    marginHorizontal: 5,
  },
});
