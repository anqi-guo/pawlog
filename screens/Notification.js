import { StyleSheet, Text, View, FlatList } from "react-native";
import React, { useState, useEffect } from "react";
import { GlobalStyles } from "../constants/styles";
import { onSnapshot, collection, doc } from "firebase/firestore";
import { database, auth } from "../firebase-files/firebaseSetup";


export default function Notification() {
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    const unsubscribe = onSnapshot (
      collection (doc (database, 'users', auth.currentUser.uid), 'notifications'),
      snapshot => {
        const formattedData = snapshot.docs.map(doc => {
          const { title, body, date } = doc.data();
          return {
            id: doc.id,
            title,
            body,
            date: date.toDate(),
          };
        })
        .sort((a, b) => b.date.getTime() - a.date.getTime());
        setNotifications(formattedData);
      },
      error => console.log(error.message)
    );
    return () => unsubscribe();
  }, [])

  return (
    <View style={styles.container}>
      <FlatList
        data={notifications}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <View style={styles.notificationContainer}>
            <Text style={styles.titleText}>{item.title}</Text>
            <Text style={styles.bodyText}>{item.body}</Text>
            <Text style={styles.dateText}>{item.date.toDateString()}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: GlobalStyles.colors.white,
    justifyContent: 'center',
  },
});