import { StyleSheet, Text, View, FlatList, TouchableOpacity } from "react-native";
import React, { useEffect, useState } from "react";
import { useNavigation } from "@react-navigation/native";
import { readWalkRecordFromDB, readAllWalkRecordsFromDB } from "../firebase-files/firebaseHelper";

export default function MyWalks({ navigation, route}) {
  const [myWalks, setMyWalks] = useState([]);

  useEffect(() => {
    const fetchWalkRecords = async () => {
      const walks = await readAllWalkRecordsFromDB();
      const formattedWalks = walks.map(walk => ({
        id: walk.id,
        duration: walk.duration,
        distance: walk.distance,
        startTime: formatDate(new Date(walk.startTime.seconds * 1000)),
      }));
      setMyWalks(formattedWalks);
    };
    fetchWalkRecords();
  },[]);

  const formatDate = (date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0'); // Adding 1 because months are 0-indexed
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  const pressHandler = (walkId) => {
    console.log("walkId = ", walkId);
    navigation.navigate("Walk");
  };
  
  console.log("myWalks = ", myWalks)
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
            <Text>[{item.startTime}][{item.duration} seconds][{item.distance} meters]</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  walkItem: {
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#ccc",
  },
});
