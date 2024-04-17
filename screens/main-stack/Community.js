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
import PlanApplicants from "../../components/walk/PlanApplicants";
import { onSnapshot, collection } from "firebase/firestore";
import { database, auth } from "../../firebase-files/firebaseSetup";
import { sendPushNotifications } from "../../components/notification/PushNotification";
import { AntDesign } from "@expo/vector-icons";
import { GlobalStyles } from "../../util/constants/styles";
import { joinPlan, deletePlan } from "../../firebase-files/firebaseHelper";

export default function Community() {
  const navigation = useNavigation();
  const [showNewModal, setShowNewModal] = useState(false);
  const [showExistingModal, setShowExistingModal] = useState(false);
  const [plans, setPlans] = useState([]);
  const [planId, setPlanId] = useState(null);

  useEffect(() => {
    const subscribe = onSnapshot(collection(database, "plans"), (snapshot) => {
      const plans = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
      setPlans(plans);
      //console.log("Plans:", plans);
    });
    return () => subscribe();
  }, []);

  function joinHandler(item) {
    sendPushNotifications(item.createdBy, {
      title: "Walk Invitation",
      body: `${auth.currentUser.displayName} wants to join your walk!`,
    });
    joinPlan(item.id, auth.currentUser.uid, auth.currentUser.displayName);
    console.log("Joining walk", item.createdBy);
  }

  function checkApplicantsHandler(planId) {
    setShowExistingModal(true);
    setPlanId(planId);
  }

  function deleteHandler(planId) {
    deletePlan(planId);
  }

  return (
    <View style={styles.container}>
      <WalkPlanner
        visible={showNewModal}
        dismissModal={() => setShowNewModal(false)}
      />
      <PlanApplicants
        visible={showExistingModal}
        dismissModal={() => setShowExistingModal(false)}
        planId={planId}
      />
      <FlatList
        data={plans}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.planContainer} onPress={() => checkApplicantsHandler(item.id)}>
            <View>
              <Text>Time: {item.time}</Text>
              <Text>From: {item.startLocation}</Text>
              <Text>To: {item.endLocation}</Text>
            </View>
            {item.createdBy !== auth.currentUser.uid ? (
              <TouchableOpacity
                onPress={() => joinHandler(item)}
                style={styles.existingPlanButton}
              >
                <Text>Join Walk</Text>
              </TouchableOpacity>
            ) : (
              <TouchableOpacity
                onPress={() => deleteHandler(item.id)}
                style={styles.existingPlanButton}
              >
                <Text>Delete</Text>
              </TouchableOpacity>
            )}
          </TouchableOpacity>
        )}
        keyExtractor={(item) => item.id}
      />
      <TouchableOpacity
        onPress={() => setShowNewModal(true)}
        style={styles.newPlanButton}
      >
        <Text>Publish Your Dog Walking Plan</Text>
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
    backgroundColor: GlobalStyles.colors.primary,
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
    backgroundColor: "lightgrey",
  },
  existingPlanButton: {
    backgroundColor: "lightgreen",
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
});
