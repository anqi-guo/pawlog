import { Platform, Alert } from "react-native";
import * as Notifications from "expo-notifications";
import { getWalksForToday } from "../firebase-files/firebaseHelper";

export async function setupPushNotification() {
  try {
    await registerForPushNotificationAsync().then(() => {
      console.log("Push notification token registered");
    });
    
    // Give sugggestions on when to walk the dog
    await scheduleWalkTimePushNotification();

    // Check if the user has already walked the dog today
    const walkedDogToday = (await getWalksForToday()) > 0;
    console.log("walkedDogToday:", walkedDogToday);
    if (!walkedDogToday) {
      await scheduleWalkCountPushNotification();
    }
  } catch (error) {
    console.error("Error setting up push notifications:", error);
  }
}

async function registerForPushNotificationAsync() {
  let token;

  if (Platform.OS === "android") {
    await Notifications.setNotificationChannelAsync("default", {
      name: "default",
      importance: Notifications.AndroidImportance.MAX,
      vibrationPattern: [0, 250, 250, 250],
      lightColor: "#FF231F7C",
    });
  }

  const { status: existingStatus } = await Notifications.getPermissionsAsync();
  let finalStatus = existingStatus;

  if (existingStatus !== "granted") {
    const { status } = await Notifications.requestPermissionsAsync();
    finalStatus = status;
  }

  if (finalStatus !== "granted") {
    Alert.alert("Permission not granted for notifications");
    return;
  }

  token = (await Notifications.getExpoPushTokenAsync()).data;
  // Optionally return or store the push token
}

async function scheduleWalkTimePushNotification() {
  
}

async function scheduleWalkCountPushNotification() {
  try {
    await Notifications.scheduleNotificationAsync({
      content: {
        title: "Walk the Dog Reminder 🐕",
        body: "Don't forget to take your dog for a walk today!",
      },
      trigger: {
        hour: 20,
        minute: 0,
        repeats: true,
      },
    });
  } catch (error) {
    console.error("Error scheduling notification:", error);
  }
}
