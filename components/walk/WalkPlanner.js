import { StyleSheet, Text, View, Dimensions, TextInput, Modal, ScrollView, TouchableOpacity } from 'react-native'
import React, { useState } from 'react'
import DateTimePicker from '@react-native-community/datetimepicker';
import { createPlanInDB } from '../../firebase-files/firebaseHelper';

export default function WalkPlanner({visible, dismissModal}) {
  const [time, setTime] = useState(null);
  const [startLocation, setStartLocation] = useState(null);
  const [endLocation, setEndLocation] = useState(null);

  function submitHandler() {
    console.log("Submitted time:", time);
    createPlanInDB({time, startLocation, endLocation});
    dismissModal();
  }

  return (
    <Modal visible={visible} transparent animationType="slide">
      <ScrollView>
        <View style={styles.modalContainer}>
          <View style={{flexDirection:"row"}}>
            <Text>From</Text>
            <TextInput
              style={styles.inputContainer}
              placeholder="Where?"
              value={startLocation}
              onChangeText={setStartLocation}
            />
          </View>
          <View style={{flexDirection:"row"}}>
            <Text>To</Text>
            <TextInput
              style={styles.inputContainer}
              placeholder="Where?"
              value={endLocation}
              onChangeText={setEndLocation}
            />
          </View>
          <View style={{flexDirection:"row"}}>
            <Text>When</Text>
            <TextInput
              style={styles.inputContainer}
              placeholder="Where?"
              value={time}
              onChangeText={setTime}
            />
          </View>
          <View style={styles.buttonContainer}>
            <TouchableOpacity onPress={submitHandler}>
              <Text>Submit</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={dismissModal}>
              <Text>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </Modal>
  )
}

const { width, height } = Dimensions.get("window");

const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
    justifyContent: "space-around",
    alignItems: "center",
    backgroundColor: "white",
    marginHorizontal: 20,
    paddingVertical: 30,
    paddingHorizontal: 10,
    height: height * 0.3,
    marginTop: height * 0.2,
  },
  inputContainer: {
    width: "80%",
    borderBottomWidth: 1,
    padding: 10,
  },
  buttonContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    width: "100%",
  },
});
