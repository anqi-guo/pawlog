import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  FlatList,
  Dimensions,
} from "react-native";
import React, { useEffect, useState } from "react";
import { useNavigation } from "@react-navigation/native";
import WalkPlanner from "../../components/walk/WalkPlanner";
import { onSnapshot, collection } from "firebase/firestore";
import { database, auth } from "../../firebase-files/firebaseSetup";
import { FontAwesome5, AntDesign } from '@expo/vector-icons';
import { GlobalStyles } from "../../util/constants/styles";
import {
  deletePlanFromDB,
  deleteAlarmFromDB,
  getPlanFromDB
} from "../../firebase-files/firebaseHelper";
import { cancelLocalNotification } from "../../components/notification/LocalNotification";
import { sendPushNotifications } from "../../components/notification/PushNotification";
import { set } from "firebase/database";

export default function Community() {
  const [showModal, setShowModal] = useState(false);
  const [plans, setPlans] = useState([]);
  const [plan, setPlan] = useState(null);

  useEffect(() => {
    const subscribe = onSnapshot(collection(database, "plans"), (snapshot) => {
      const plans = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
      setPlans(plans);
    });
    return () => subscribe();
  }, []);

  async function deleteHandler(planId) {
    const plan = await getPlanFromDB(planId);
    console.log(plan.participants);
    plan.participants.forEach((participant) => {
      participant !== auth.currentUser.uid &&
      sendPushNotifications(
        participant,{
          title: "Walk Plan Cancelled",
          body: `${plan.date} ${plan.time} ${plan.from} -> ${plan.to}.`
        }
      );
    })

    await deletePlanFromDB(planId);
    const notificationId = await deleteAlarmFromDB(planId);
    await cancelLocalNotification(notificationId);
  }
  
  async function openPlanHandler(planId) {
    const plan = await getPlanFromDB(planId);
    setPlan(plan);
    setShowModal(true);
  }

  function newPlanHandler() {
    setPlan(null);
    setShowModal(true);
  }

  function dismissModal() {
    setShowModal(false);
    setPlan(null);
  }

  return (
    <View style={styles.container}>
      <WalkPlanner
        visible={showModal}
        dismissModal={dismissModal}
        plan={plan}
      />
      <FlatList
        data={plans}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.planContainer}
            onPress={() => openPlanHandler(item.id)}
          >
            <View style={styles.planTextContainer}>
              <Text>{item.date} {item.time}</Text>
              <Text>{item.from}{' -> '}{item.to}</Text>
            </View>
            {item.createdBy !== auth.currentUser.uid ? (
              item.participants.includes(auth.currentUser.uid) ? (
                <View style={styles.checkButtonContainer}>
                  <AntDesign name="checksquareo" size={24} color="black" />
                </View>
              ) : (
                null
              )
            ) : (
              <TouchableOpacity
                onPress={() => deleteHandler(item.id)}
                style={styles.existingPlanButton}
              >
                <AntDesign name="delete" size={height / 40} color="black" />
              </TouchableOpacity>
            )}
          </TouchableOpacity>
        )}
        keyExtractor={(item) => item.id}
      />
      <TouchableOpacity onPress={newPlanHandler} style={styles.newPlanButton}>
        <FontAwesome5 name="plus-circle" size={50} color="#81b8a8" />
      </TouchableOpacity>
    </View>
  );
}

const { width, height } = Dimensions.get("window");

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "space-between",
  },
  newPlanButton: {
    padding: 10,
    margin: 30,
    borderRadius: 5,
    alignItems: "center",
  },
  planContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 10,
    margin: 10,
    borderRadius: 5,
    backgroundColor: "white",
    height: height * 0.1,
  },
  existingPlanButton: {
    padding: 5,
    borderRadius: 5,
    alignItems: "center",
    justifyContent: "center",
  },
  ownPlanText: {
    width: width * 0.3,
    padding: 5,
    borderRadius: 5,
    alignItems: "center",
    justifyContent: "center",
  },
  checkButtonContainer: {
    padding: 5,
    borderRadius: 5,
    alignItems: "center",
    justifyContent: "center",
  },
  planTextContainer: {
    flex:1,
    justifyContent: "space-between"
  },
});
