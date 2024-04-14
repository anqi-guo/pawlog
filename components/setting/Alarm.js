import { StyleSheet, Platform, View, Modal, Dimensions } from "react-native";
import React, { useState, useEffect } from "react";
import { GlobalStyles } from "../../util/constants/styles";
import PressableButton from "../../util/UI/PressableButton";
import { ButtonStyles } from "../../util/constants/buttonStyles";
import DateTimePicker from "@react-native-community/datetimepicker";
import { writeToDB, updateToDB } from "../../firebase-files/firebaseHelper";
import {
  setLocalNotification,
  cancelLocalNotification,
} from "../NotificationManager";

export default function Alarm({ visible, dismissModal, alarm }) {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    if (alarm) {
      setTime(formatTime(alarm.time));
    } else {
      setTime(new Date());
    }
  }, [alarm]);

  function onChangeIOS(event, selectedTime) {
    const currentTime = selectedTime || time;
    setTime(currentTime);
  }

  function onChangeAndroid(event, selectedTime) {
    const currentTime = selectedTime || time;
    if (event.type === "set") {
      saveHandler(currentTime);
    } else if (event.type === "dismissed") {
      dismissModal();
    }
  }

  function formatTime(time) {
    const date = new Date();
    const [hours, minutes] = time.split(":");
    date.setHours(hours);
    date.setMinutes(minutes);
    return date;
  }

  async function saveHandler(androidTime) {
    const unformattedTime = Platform.OS === "android" ? androidTime : time;
    console.log("unformattedTime:", unformattedTime);
    dismissModal();
    const formattedTime = unformattedTime.toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    });
    console.log("formattedTime:", formattedTime);
    const notificationId = await setLocalNotification(formattedTime);

    if (!alarm) {
      writeToDB("alarm", {
        time: formattedTime,
        notificationId,
      });
    } else {
      await cancelLocalNotification(alarm.notificationId);
      updateToDB("alarm", alarm.id, {
        time: formattedTime,
        notificationId,
      });
    }
  }
  function cancelHandler() {
    console.log("Cancel Alarm");
    dismissModal();
  }


  if (Platform.OS === "ios") {
    return (
      <Modal visible={visible} transparent={true} animationType="slide">
        <View style={styles.container}>
          <View style={styles.topButtonContainer}>
            <PressableButton
              customStyle={ButtonStyles.cancelButton}
              onPressFunction={cancelHandler}
              children={"Cancel"}
            />
            <PressableButton
              customStyle={ButtonStyles.saveButton}
              onPressFunction={saveHandler}
              children={"Save"}
            />
          </View>
          <DateTimePicker
            testID="dateTimePicker"
            value={time}
            mode="time"
            is24Hour={true}
            display="spinner"
            onChange={onChangeIOS}
            themeVariant="light"
          />
        </View>
      </Modal>
  )} else if (Platform.OS === "android" && visible){
    return (
      <DateTimePicker
        testID="dateTimePicker"
        value={time}
        mode="time"
        is24Hour={true}
        display="spinner"
        onChange={onChangeAndroid}
        themeVariant="light"
      />
    )};
}

const { width, height } = Dimensions.get("window");

const styles = StyleSheet.create({
  container: {
    flex: 1,
    //justifyContent: 'center',
    alignItems: "center",
    backgroundColor: GlobalStyles.colors.white,
    marginTop: height * 0.5,
  },
  topButtonContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: width * 0.9,
    marginVertical: 20,
  },
  closeButton: {
    backgroundColor: GlobalStyles.colors.secondary,
    padding: 10,
    borderRadius: 5,
  },
  saveButton: {
    backgroundColor: GlobalStyles.colors.secondary,
    padding: 10,
    borderRadius: 5,
  },
});
