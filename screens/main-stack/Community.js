import { StyleSheet, Text, View, TouchableOpacity, FlatList } from 'react-native'
import React, {useEffect, useState} from 'react'
import { useNavigation } from '@react-navigation/native'
import WalkPlanner from '../../components/walk/WalkPlanner';
import { onSnapshot, collection } from 'firebase/firestore';
import { database } from '../../firebase-files/firebaseSetup';
import { sendPushNotifications } from '../../components/notification/PushNotification';


export default function Community() {
  const navigation = useNavigation();
  const [showModal, setShowModal] = useState(false);
  const [plans, setPlans] = useState([]);

  useEffect(() => {
    const subscribe = onSnapshot(collection(database, 'plans'), (snapshot) => {
      const plans = snapshot.docs.map(doc => ({id: doc.id, ...doc.data()}));
      setPlans(plans);
      console.log("Plans:", plans);
    });
    return () => subscribe();
  }, []);

  function joinWalkHandler(creator) {
    sendPushNotifications(creator);
    console.log("Joining walk", creator);
  }


  return (
    <View>
      <WalkPlanner visible={showModal} dismissModal={() => setShowModal(false)}/>
      <FlatList
        data={plans}
        renderItem={({item}) => (
          <View style={styles.planContainer}>
            <View>
              <Text>Time: {item.time}</Text>
              <Text>From: {item.startLocation}</Text>
              <Text>To: {item.endLocation}</Text>
            </View>
            <TouchableOpacity onPress={() => joinWalkHandler(item.createdBy)} style={styles.existingPlanButton}>
              <Text>Join Walk</Text>
            </TouchableOpacity>
          </View>
        )}
        keyExtractor={item => item.id}
      />
      <TouchableOpacity onPress={() => setShowModal(true)} style={styles.newPlanButton}>
        <Text>Open Walk Planner</Text>
      </TouchableOpacity>
    </View>
  )
}

const styles = StyleSheet.create({
  newPlanButton: {
    backgroundColor: 'lightblue',
    padding: 10,
    margin: 10,
    borderRadius: 5,
    alignItems: 'center'
  },
  planContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 10,
    margin: 10,
    borderRadius: 5,
    backgroundColor: 'lightgrey'
  },
  existingPlanButton: {
    backgroundColor: 'lightgreen',
    padding: 5,
    borderRadius: 5,
    alignItems: 'center',
    justifyContent: 'center'
  }
})