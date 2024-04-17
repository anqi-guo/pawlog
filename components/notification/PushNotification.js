import * as TaskManager from "expo-task-manager";
import * as BackgroundFetch from "expo-background-fetch";
import * as Device from "expo-device";
import { getPushTokenFromDB } from "../../firebase-files/firebaseHelper";
import { verifyPermissions } from "./NotificationManager";
import { getWeather } from "../Weather";
import { Platform } from "react-native";

const BACKGROUND_FETCH_TASK = "pushNotificationTask";

export async function getPushToken() {
  try {
    if (!Device.isDevice) {
      console.log("Push notifications are not available on simulators");
      return;
    }

    const hasPermission = await verifyPermissions();
    if (!hasPermission) {
      return;
    }

    if (Platform.OS === "android") {
      await Notifications.setNotificationChannelAsync("default", {
        name: "default",
        importance: Notifications.AndroidImportance.MAX,
        vibrationPattern: [0, 250, 250, 250],
        lightColor: "#FF231F7C",
      });
    }

    const token = (await Notifications.getExpoPushTokenAsync()).data;
    return token;
  } catch (error) {
    console.error("Error registering for push notification:", error);
  }
}

async function getBestWalkTime() {
  try {
    const weather = await getWeather();
    const weatherHourlyData = weather.forecast.forecastday[0].hour;
    if (!weatherHourlyData) {
      return "No weather data available!";
    } else {
      // Filter weather data to exclude times before 8am and after 8pm
      const dayTime = weatherHourlyData.filter((hourData) => {
        const hour = new Date(hourData.time).getHours();
        return hour >= 8 && hour <= 20; // Include hours between 8am (8) and 8pm (20)
      });

      // Filter weather data to include only hours with chance of rain less than 50%
      const noRainTime = dayTime.filter(
        (hourData) => hourData.chance_of_rain < 50
      );

      // Sort filtered weather data by chance of rain in ascending order
      noRainTime.sort((a, b) => a.chance_of_rain - b.chance_of_rain);

      // Extract the top two best times (lowest chance of rain) from the sorted data
      const bestTimes = noRainTime.map((hourData) =>
        hourData.time.slice(11, 16)
      );

      if (bestTimes.length === 0) {
        return "No good times to walk your dog 🐕 today";
      } else if (bestTimes.length >= 12) {
        return "All day is good to walk your dog 🐕";
      } else {
        return bestTimes.slice(0, 4).join(", ");
      }
    }
  } catch (error) {
    console.error("Error getting best walk time:", error);
  }
}

export async function sendPushNotifications() {
  try {
    const pushToken = await getPushTokenFromDB();
    const bestWalkTime = await getBestWalkTime();
    fetch("https://exp.host/--/api/v2/push/send", {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Accept-encoding": "gzip, deflate",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        to: pushToken,
        title: "Today's best times to walk your dog 🐕 are...",
        body: bestWalkTime,
      }),
    });
  } catch (error) {
    console.error("Error setting up push notifications:", error);
  }
}

export async function registerBackgroundTask() {
  TaskManager.defineTask(BACKGROUND_FETCH_TASK, async () => {
    try {
      await sendPushNotifications();
      console.log("Background task completed");
      return BackgroundFetch.Result.NewData;
    } catch (error) {
      console.error("Error running background task:", error);
      return BackgroundFetch.Result.Failed;
    }
  });

  const now = new Date();
  const triggerTime = new Date(now);
  const hour = 0;
  const minute = 4;
  triggerTime.setHours(hour, minute, 0, 0);

  let delayMillis = triggerTime.getTime() - now.getTime();
  if (delayMillis < 0) {
    delayMillis += 24 * 60 * 60 * 1000; // Add 24 hours in milliseconds
  }

  const backgroundTask = () => {
    TaskManager.executeTaskAsync(BACKGROUND_FETCH_TASK);
    console.log("Background task executed");
  };

  setTimeout(backgroundTask, delayMillis);
}

export async function unregisterBackgroundTask() {
  await BackgroundFetch.unregisterTaskAsync(BACKGROUND_FETCH_TASK);
  console.log("Background task unregistered");
}
