import {
  StyleSheet,
  Text,
  View,
  Dimensions,
  TextInput,
  Modal,
  ScrollView,
  TouchableOpacity,
  FlatList,
  Image,
} from "react-native";
import React, { useEffect, useState } from "react";
import DateTimePicker from "@react-native-community/datetimepicker";
import {
  createPlanInDB,
  getPlanFromDB,
  getUserInfoFromDB,
  joinPlanInDB,
  updatePlanInDB,
  quitPlanFromDB
} from "../../firebase-files/firebaseHelper";
import { auth } from "../../firebase-files/firebaseSetup";
import { sendPushNotifications } from "../../components/notification/PushNotification";
import { onSnapshot, doc } from "firebase/firestore";
import { database } from "../../firebase-files/firebaseSetup";

export default function WalkPlanner({ visible, dismissModal, planId }) {
  const [creator, setCreator] = useState(null);
  const [time, setTime] = useState(null);
  const [startLocation, setStartLocation] = useState(null);
  const [endLocation, setEndLocation] = useState(null);
  const [participants, setParticipants] = useState([]);
  const [isEditable, setIsEditable] = useState(true);
  const [isParticipant, setIsParticipant] = useState(false);

  useEffect(() => {
    async function getPlan() {
      try {
        const plan = await getPlanFromDB(planId);

        setCreator(plan.createdBy);
        setTime(plan.time);
        setStartLocation(plan.startLocation);
        setEndLocation(plan.endLocation);
        setIsEditable(plan.createdBy === auth.currentUser.uid);

        const participants = await Promise.all(
          plan.participants.map(async (userId) => {
            const user = await getUserInfoFromDB(userId);
            return { userId: userId, userImage: user.profileImage };
          })
        );
        setParticipants(participants);

        setIsParticipant(plan.participants.includes(auth.currentUser.uid));
      } catch (err) {
        console.log("getPlan error:", err);
      }
    }
    if (!planId) {
      setCreator(null);
      setTime(null);
      setStartLocation(null);
      setEndLocation(null);
      setIsEditable(true);
      setParticipants([]);
      setIsParticipant(false);
    } else {
      getPlan();
    }
  }, [planId]);

  function submitHandler() {
    console.log("Submitted time:", time);
    createPlanInDB({ time, startLocation, endLocation });
    dismissModal();
  }

  function updateHandler() {
    dismissModal();
    updatePlanInDB(planId, { time, startLocation, endLocation });
    participants.forEach((participant) => {
      sendPushNotifications(participant.userId, {
        title: "Walk Update",
        body: "The walk details have been updated",
      });
    });
  }

  function updateParticipantHandler() {
    if (isParticipant) {
      quitPlanFromDB(planId, auth.currentUser.uid);
    } else {
      joinPlanInDB(planId, auth.currentUser.uid);
    }
    sendPushNotifications(creator, {
      title: "Walk Update",
      body: `${auth.currentUser.displayName} updated your walk!`,
    });
    dismissModal();
  }

  return (
    <Modal visible={visible} transparent animationType="slide">
      <View style={styles.modalContainer}>
        <View style={styles.topContainer}>
          <View style={styles.inputContainer}>
            <Text style={styles.inputLabel}>From</Text>
            <TextInput
              style={styles.inputContent}
              placeholder="From Where?"
              value={startLocation}
              onChangeText={setStartLocation}
              editable={isEditable}
            />
          </View>
          <View style={styles.inputContainer}>
            <Text style={styles.inputLabel}>To</Text>
            <TextInput
              style={styles.inputContent}
              placeholder="To Where?"
              value={endLocation}
              onChangeText={setEndLocation}
              editable={isEditable}
            />
          </View>
          <View style={styles.inputContainer}>
            <Text style={styles.inputLabel}>When</Text>
            <TextInput
              style={styles.inputContent}
              placeholder="When?"
              value={time}
              onChangeText={setTime}
              editable={isEditable}
            />
          </View>
          {planId && (
          <View style={styles.inputContainer}>
            <Text style={styles.inputLabel}>Who</Text>
            <FlatList
              data={participants}
              renderItem={({ item }) => (
                <Image
                  source={
                    item.userImage
                      ? { uri: item.userImage }
                      : require("../../assets/logo.png")
                  }
                  style={styles.image}
                />
              )}
              keyExtractor={(item) => item.userId}
              style={styles.listContainer}
              horizontal={true}
            />
          </View>
          )}
        </View>

        {isEditable ? ( // if the user is the creator of the plan
          planId ? ( // if the plan is already created
            <View style={styles.buttonContainer}>
              <TouchableOpacity onPress={updateHandler}>
                <Text>Update</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={dismissModal}>
                <Text>Close</Text>
              </TouchableOpacity>
            </View>
          ) : (
            <View style={styles.buttonContainer}>
              <TouchableOpacity onPress={submitHandler}>
                <Text>Submit</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={dismissModal}>
                <Text>Close</Text>
              </TouchableOpacity>
            </View>
          )
        ) : (
          <View style={styles.buttonContainer}>
            <TouchableOpacity onPress={updateParticipantHandler}>
              {isParticipant ? <Text>Quit</Text> : <Text>Join</Text>}
            </TouchableOpacity>
            <TouchableOpacity onPress={dismissModal}>
              <Text>Close</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
    </Modal>
  );
}

const { width, height } = Dimensions.get("window");

const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "white",
    paddingVertical: height * 0.1,
    paddingHorizontal: width * 0.05,
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
  },
  inputLabel: {
    width: "20%",
  },
  inputContent: {
    width: "80%",
    borderBottomWidth: 1,
    padding: 10,
    justifyContent: "center",
  },
  buttonContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    width: "100%",
  },
  listContainer: {
    margin: 10,
  },
  image: {
    width: 50,
    height: 50,
    borderRadius: 25,
  },
});
