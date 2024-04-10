import { StyleSheet, Text, View, Button, Platform } from 'react-native'
import React, { useState, useEffect, useRef } from 'react'
import * as Notifications from 'expo-notifications'
import * as Device from 'expo-device'
import Constants from 'expo-constants'

export default function PushNotification() {
  const [expoPushToken, setExpoPushToken] = useState("");
  const [notification, setNotification] = useState(false);
  const notificationListener = useRef();
  const responseListener = useRef();

  useEffect(() => {
    registerForPushNotificationAsync().then(token => {
      setExpoPushToken(token);
      checkAndSendDogWalkReminder();
    });

    notificationListener.current = Notifications.addNotificationReceivedListener((notification) => {
      setNotification(notification);
    });

    responseListener.current = Notifications.addNotificationResponseReceivedListener((response) => {
      console.log(response.notification.request.content.data.data);
    });

    return () => {
      Notifications.removeNotificationSubscription(notificationListener);
      Notifications.removeNotificationSubscription(responseListener);
    }
  }, []);

  async function registerForPushNotificationAsync() {
    let token;

    if (Platform.OS === 'android') {
      await Notifications.setNotificationChannelAsync('default', {
        name: 'default',
        importance: Notifications.AndroidImportance.MAX,
        vibrationPattern: [0, 250, 250, 250],
        lightColor: '#FF231F7C',
      });
    }

    if (Device.isDevice) {
      const { status: existingStatus } = await Notifications.getPermissionsAsync();
      let finalStatus = existingStatus;
      if (existingStatus !== 'granted') {
        const { status } = await Notifications.requestPermissionsAsync();
        finalStatus = status;
      }
      if (finalStatus !== 'granted') {
        alert('Failed to get push token for push notification!');
        return;
      }
    } else {
      alert('Must use physical device for Push Notifications');
    }

    token = (await Notifications.getExpoPushTokenAsync({ 
      projectId: Constants.expoConfig.extra.eas.projectId
    })).data;
    return token;
  }

  async function checkAndSendDogWalkReminder() {
    try {
      const walkedDogToday = getWalksForToday();
    }
  }

  async function schedulePushNotification() {
    await Notifications.scheduleNotificationAsync({
      content: {
        title: "Walk the Dog Reminder 🐕",
        body: "Don't forget to take your dog for a walk today!",
        data: { data: new Date().toLocaleTimeString() },
      },
      trigger: { 
        hour: 20,
        minute: 0,
        repeats: true,
       },
    });
  }

  return;
}