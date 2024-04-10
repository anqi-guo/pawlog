import { Platform, Alert } from "react-native";
import * as Notifications from "expo-notifications";
import { getWalksForToday } from "../firebase-files/firebaseHelper";
import { getWeather } from "./Weather";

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
  try {
    const weather = await getWeather();
    const bestWalkTime = getBestWalkTime(weather.forecast.forecastday[0].hour);
    await Notifications.scheduleNotificationAsync({
      content: {
        title: "Today's best times to walk your dog 🐕 are...",
        body: bestWalkTime
      },
      trigger: {
        hour: 23,
        minute: 10,
        repeats: true,
      },
    });
  } catch (error) {
    console.error("Error scheduling notification:", error);
  }
}

function getBestWalkTime(weatherData) {
  // Filter weather data to exclude times before 8am and after 8pm
  const dayTime = weatherData.filter((hourData) => {
    const hour = new Date(hourData.time).getHours();
    return hour >= 8 && hour <= 20; // Include hours between 8am (8) and 8pm (20)
  });

  // Filter weather data to include only hours with chance of rain less than 50%
  const noRainTime = dayTime.filter((hourData) => hourData.chance_of_rain < 50);

  // Sort filtered weather data by chance of rain in ascending order
  noRainTime.sort((a, b) => a.chance_of_rain - b.chance_of_rain);

  // Extract the top two best times (lowest chance of rain) from the sorted data
  const bestTimes = noRainTime.slice(0, 6).map((hourData) => 
    hourData.time.slice(11, 16));
  //console.log("Best walk times:", bestTimes.join(", "))

  if (bestTimes.length === 0) {
    return ["No good times to walk today"];
  } else {
    return bestTimes.join(", ");
  }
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
