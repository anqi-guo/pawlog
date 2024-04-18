import {
  StyleSheet,
  Text,
  View,
  Dimensions,
  TextInput,
  Modal,
  TouchableOpacity,
  FlatList,
  Image,
  Platform,
  Keyboard,
} from "react-native";
import React, { useEffect, useState } from "react";
import DateTimePicker from "@react-native-community/datetimepicker";
import {
  createPlanInDB,
  getPlanFromDB,
  getUserInfoFromDB,
  joinPlanInDB,
  updatePlanInDB,
  quitPlanFromDB,
  updateAlarmInDB,
  addAlarmToDB,
} from "../../firebase-files/firebaseHelper";
import { auth } from "../../firebase-files/firebaseSetup";
import { sendPushNotifications } from "../notification/PushNotification";
import { setLocalNotification, cancelLocalNotification } from "../notification/LocalNotification";
import { set } from "firebase/database";

export default function WalkPlanner({ visible, dismissModal, planId }) {
  const [creator, setCreator] = useState(null);
  const [startLocation, setStartLocation] = useState(null);
  const [endLocation, setEndLocation] = useState(null);
  const [participants, setParticipants] = useState([]);
  const [isEditable, setIsEditable] = useState(true);
  const [isParticipant, setIsParticipant] = useState(false);
  const [showTimePicker, setShowTimePicker] = useState(false);
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [time, setTime] = useState(null);
  const [date, setDate] = useState(null);

  useEffect(() => {
    async function getPlan() {
      try {
        const plan = await getPlanFromDB(planId);

        setCreator(plan.createdBy);
        setStartLocation(plan.from);
        setEndLocation(plan.to);
        setIsEditable(plan.createdBy === auth.currentUser.uid);
        setDate(stringToDate(plan.date));
        setTime(stringToTime(plan.time));
        setShowDatePicker(false);
        setShowTimePicker(false);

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
      setDate(null);
      setTime(null);
      setStartLocation(null);
      setEndLocation(null);
      setIsEditable(true);
      setParticipants([]);
      setIsParticipant(false);
      setShowTimePicker(false);
      setShowDatePicker(false);
    } else {
      getPlan();
    }
  }, [planId]);

  function getTrueDate() {
    const trueDate = new Date();
    trueDate.setFullYear(date.getFullYear());
    trueDate.setMonth(date.getMonth());
    trueDate.setDate(date.getDate());
    trueDate.setHours(time.getHours());
    trueDate.setMinutes(time.getMinutes());
    trueDate.setSeconds(0);
    return trueDate;
  }
  
  function validateInput() {
    if (!date || !time) {
      alert("Invalid date and time");
      return false;
    }
    const trueDate = getTrueDate();
    if (trueDate < new Date()) {
      alert("Invalid date and time");
      return false;
    } else if (!startLocation || !endLocation) {
      alert("Invalid location");
      return false;
    }
    return true;
  }

  async function submitHandler() {
    if (!validateInput()) {
      return;
    }
    dismissModal();
    const planId = await createPlanInDB({ 
      date: dateToString(date), 
      time: timeToString(time), 
      from: startLocation, 
      to: endLocation });

    const trueDate = getTrueDate();
    const notificationId = await setLocalNotification(trueDate);
    await addAlarmToDB(planId, notificationId, trueDate);
  }

  async function updateHandler() {
    if (!validateInput()) {
      return;
    }
    dismissModal();
    updatePlanInDB(planId, { 
      date: dateToString(date), 
      time: timeToString(time), 
      from: startLocation, 
      to: endLocation
    });
    participants.forEach((participant) => {
      participant.userId !== auth.currentUser.uid &&
      sendPushNotifications(participant.userId, {
        title: "Walk Update",
        body: "The walk details have been updated",
      });
    });
    const trueDate = getTrueDate();
    const notificationId = await setLocalNotification(trueDate);
    const oldNotificationId = await updateAlarmInDB(planId, notificationId, trueDate);
    await cancelLocalNotification(oldNotificationId);
  }

  function dateToString(date) {
    if (!date) {
      return null;
    }
    const year = date.getFullYear();
    const month = date.getMonth() + 1;
    const day = date.getDate();
    return `${year}-${month}-${day}`;
  }

  function timeToString(time) {
    if (!time) {
      return null;
    }
    const hours = time.getHours();
    const minutes = time.getMinutes();
    return `${hours}:${minutes}`;
  }

  function stringToDate(dateString) {
    const [year, month, day] = dateString.split("-");
    return new Date(year, month - 1, day);
  }

  function stringToTime(timeString) {
    const [hours, minutes] = timeString.split(":");
    const time = new Date();
    time.setHours(hours, minutes);
    return time;
  }

  function updateParticipantHandler() {
    if (isParticipant) {
      quitPlanFromDB(planId, auth.currentUser.uid);
    } else {
      joinPlanInDB(planId, auth.currentUser.uid);
    }
    sendPushNotifications(creator, {
      title: "Walk Update",
      body: isParticipant ? `${auth.currentUser.displayName} quit your walk!` : `${auth.currentUser.displayName} joined your walk!`,
    });
    dismissModal();
  }

  return (
    <Modal visible={visible} transparent animationType="slide">
      <View style={styles.modalContainer}>
        <View style={styles.topContainer}>
          <View style={styles.inputContainer}>
            <View style={styles.inputLabel}>
              <Text>From</Text>
            </View>
            {isEditable ? (
              <TextInput
                style={[styles.textContent, styles.inputContent]}
                value={startLocation}
                onChangeText={setStartLocation}
                onFocus={() => {
                  setShowTimePicker(false);
                  setShowDatePicker(false);
                }}
              />
            ) : (
              <Text style={styles.textContent}>{startLocation}</Text>
            )}
          </View>
          <View style={styles.inputContainer}>
            <View style={styles.inputLabel}>
              <Text>To</Text>
            </View>
            {isEditable ? (
              <TextInput
                style={[styles.textContent, styles.inputContent]}
                value={endLocation}
                onChangeText={setEndLocation}
                onFocus={() => {
                  setShowTimePicker(false);
                  setShowDatePicker(false);
                }}
              />
            ) : (
              <Text style={styles.textContent}>{endLocation}</Text>
            )}
          </View>
          <View style={styles.inputContainer}>
            <View style={styles.inputLabel}>
              <Text>When</Text>
            </View>
            {isEditable ? (
              <View style={[styles.textContent, styles.inputContent]}>
                <TouchableOpacity
                  onPress={() => {
                    setShowDatePicker(!showDatePicker);
                    setShowTimePicker(false);
                    Keyboard.dismiss();
                  }}
                >
                  <View>
                  {date ? (
                      <Text>{dateToString(date)}</Text>
                    ) : (
                      <Text style={{color:"grey"}}>Date</Text>
                    )}
                  </View>
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={() => {
                    setShowTimePicker(!showTimePicker);
                    setShowDatePicker(false);
                    Keyboard.dismiss();
                  }}
                >
                  <View>
                    {time ? (
                      <Text>{timeToString(time)}</Text>
                    ) : (
                      <Text style={{color:"grey"}}>Time</Text>
                    )}
                  </View>
                </TouchableOpacity>
              </View>
            ) : (
              <Text style={styles.textContent}>
                {dateToString(date)} {timeToString(time)}
              </Text>
            )}
          </View>
          
          {planId && (
          <View style={styles.inputContainer}>
            <View style={styles.inputLabel}>
              <Text>Who</Text>
            </View>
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
        <View style={styles.middleContainer}>
        {showDatePicker && (
          <DateTimePicker
            value={date || new Date()}
            mode="date"
            display="inline"
            themeVariant="light"
            onChange={(event, selectedDate) => {
              setDate(selectedDate);
              if (Platform.OS === "android" && (event.type === "set" || event.type === "dismissed")) {
                setShowDatePicker(false);
              }
            }}
          />
        )}
        {showTimePicker && (
          <DateTimePicker
            value={time || new Date()}
            mode="time"
            display="spinner"
            is24Hour={true}
            themeVariant="light"
            onChange={(event, selectedTime) => {
              setTime(selectedTime);
              if (Platform.OS === "android" && (event.type === "set" || event.type === "dismissed")) {
                setShowTimePicker(false);
              }
            }}
          />
        )}
        </View>

        {isEditable ? ( // if the user is the creator of the plan
          planId ? ( // if the plan is already created
            <View style={styles.bottomContainer}>
              <TouchableOpacity onPress={updateHandler}>
                <Text>Update</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={dismissModal}>
                <Text>Close</Text>
              </TouchableOpacity>
            </View>
          ) : (
            <View style={styles.bottomContainer}>
              <TouchableOpacity onPress={submitHandler}>
                <Text>Submit</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={dismissModal}>
                <Text>Close</Text>
              </TouchableOpacity>
            </View>
          )
        ) : (
          <View style={styles.bottomContainer}>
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
    width: width * 0.15,
    mariginRight: 10,
  },
  inputContent: {
    borderBottomWidth: 1,
    borderBottomColor: "black",
  },
  textContent: {
    flexDirection: "row",
    justifyContent: "space-around",
    width: width * 0.7,
    padding: 10,
  },
  listContainer: {
    margin: 10,
  },
  image: {
    width: 50,
    height: 50,
    borderRadius: 25,
  },
  topContainer: {
    flex: .3
  },
  middleContainer: {
    flex: .6,
    justifyContent: "center",
  },
  bottomContainer: {
    flex: .1,
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    width: "100%",
  },
});
