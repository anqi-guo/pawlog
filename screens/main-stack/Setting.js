import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  FlatList,
  Dimensions,
  Alert,
  Platform,
} from "react-native";
import React, { useEffect, useState } from "react";
import { useNavigation } from "@react-navigation/native";
import { AntDesign, Entypo } from "@expo/vector-icons";
import Alarm from "../../components/setting/Alarm";
import { onSnapshot, collection, doc } from "firebase/firestore";
import { database, auth } from "../../firebase-files/firebaseSetup";
import { deleteFromDB } from "../../firebase-files/firebaseHelper";
import { cancelLocalNotification } from "../../components/NotificationManager";
import { getAllScheduledNotificationsAsync } from "expo-notifications";

export default function Setting() {
  const navigation = useNavigation();
  const [showModal, setShowModal] = useState(false);
  const [alarms, setAlarms] = useState([]);
  const [thisAlarm, setThisAlarm] = useState(null);

  useEffect(() => {
    const unsubscribe = onSnapshot(
      collection(doc(database, "users", auth.currentUser.uid), "alarm"),
      (snapshot) => {
        const alarms = snapshot.docs
          .map((doc) => {
            const data = doc.data();
            return {
              id: doc.id,
              ...data,
            };
          })
          .sort(
            (a, b) =>
              parseInt(a.time.replace(":", "")) -
              parseInt(b.time.replace(":", ""))
          );
        setAlarms(alarms);
      }
    );
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    navigation.setOptions({
      title: "Alarm to Walk Dog",
      headerRight: () => (
        <TouchableOpacity onPress={plusHandler}>
          <Entypo
            name="plus"
            size={24}
            color="black"
            style={{ marginRight: 2 }}
          />
        </TouchableOpacity>
      ),
    });
  }, []);

  useEffect(() => {
    getAllScheduledNotificationsAsync().then((notifications) => {
      console.log(
        "All Scheduled Notifications:",
        notifications.map((n) => n.content.title)
      );
    });
  }, []);

  function plusHandler() {
    setShowModal(true);
  }

  function editHandler(item) {
    setShowModal(true);
    setThisAlarm(item);
  }

  async function deleteHandler(item) {
    deleteFromDB("alarm", item.id);
    await cancelLocalNotification(item.notificationId);
  }

  function dismissModal() {
    setShowModal(false);
    setThisAlarm(null);
  }

  return (
    <View style={styles.container}>
      <Alarm 
        visible={showModal} 
        dismissModal={dismissModal} 
        alarm={thisAlarm} 
      />
      <FlatList
        data={alarms}
        renderItem={({ item }) => (
          <TouchableOpacity onPress={() => editHandler(item)}>
            <View style={styles.alarmContainer}>
              <Text>{item.time}</Text>
              <TouchableOpacity
                onPress={() => {
                  Alert.alert(
                    "Confirm Delete",
                    "Are you sure you want to delete this alarm?",
                    [
                      { text: "No", style: "cancel" },
                      { text: "Yes", onPress: () => deleteHandler(item) },
                    ],
                    { cancelable: true }
                  );
                }}
                style={styles.button}
              >
                <AntDesign name="delete" size={height / 55} color="grey" />
              </TouchableOpacity>
            </View>
          </TouchableOpacity>
        )}
        keyExtractor={(item) => item.id}
      />
    </View>
  );
}

const { width, height } = Dimensions.get("window");

const styles = StyleSheet.create({
  container: {
    flex: 1,
    margin: 10,
    //justifyContent: 'center',
    //alignItems: 'center',
  },
  alarmContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 10,
    marginVertical: 5,
    borderBottomWidth: 1,
    borderBottomColor: "lightgrey",
  },
});
