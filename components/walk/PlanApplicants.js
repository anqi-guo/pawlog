import { StyleSheet, Text, View, Dimensions, FlatList, Modal, ScrollView, TouchableOpacity } from 'react-native'
import React, { useState, useEffect } from 'react'
import { getPlanApplicants, updateApplicantStatus } from '../../firebase-files/firebaseHelper';
import { sendPushNotifications } from '../notification/PushNotification';
import { database } from '../../firebase-files/firebaseSetup';
import { onSnapshot, doc } from "firebase/firestore";

export default function PlanApplicants({visible, dismissModal, planId}) {
  const [applicants, setApplicants] = useState([]);

  useEffect(() => {
    const subscribe = onSnapshot(
      doc(database, "plans", planId), (doc) => {
        setApplicants(doc.data().applicants);
    });
    return () => subscribe();
  }, [planId]);

  async function updateStatusHandler(applicant, status) {
    await updateApplicantStatus(planId, applicant, status);
    console.log("Sending push notification to:", applicant);
    sendPushNotifications(applicant, {title: "Walk status updated", body: `Your application status has been updated to ${status}`});
    //console.log("Updating status:", status);
  }

  return (
    <Modal visible={visible} transparent animationType="slide">
      <View style={styles.modalContainer}>
        <FlatList
          data={applicants}
          renderItem={({item}) => (
            <View style={styles.itemContainer}>
              <View style={styles.itemTextContainer}>
                <Text>{item.applicantName}</Text>
              </View>
              <View style={styles.itemButtonContainer}>
                <TouchableOpacity onPress={() => updateStatusHandler(item.applicantId, "reject")}>
                  {item.status === "reject" ? 
                  <View style={styles.currentStatusButton}>
                    <Text>Rejected</Text>
                  </View>
                 :  <Text>Reject</Text>}
                </TouchableOpacity>
                <TouchableOpacity onPress={() => updateStatusHandler(item.applicantId, "accept")}>
                {item.status === "accept" ? 
                <View style={styles.currentStatusButton}>
                  <Text>Accepted</Text>
                </View>
                : <Text>Accept</Text>}
                </TouchableOpacity>
              </View>
            </View>
          )}
        />
        <TouchableOpacity onPress={dismissModal}>
          <Text>Close</Text>
        </TouchableOpacity>
      </View>
    </Modal>
  )
}

const { width, height } = Dimensions.get("window");

const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
    justifyContent: "space-around",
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
  itemContainer: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 10,
    margin: 10,
    borderRadius: 5,
    backgroundColor: "lightgrey",
  },
  itemTextContainer: {
    flex: .4
  },
  itemButtonContainer: {
    flex: .6,
    flexDirection: "row",
    justifyContent: "space-around",
  },
  currentStatusButton: {
    backgroundColor: "lightgreen",
    padding: 5,
    borderRadius: 5,
    alignItems: "center",
    justifyContent: "center",
  },
});
