import * as Notifications from "expo-notifications";
import { verifyPermissions } from "./NotificationManager";


export async function setLocalNotification(date) {
  console.log("date:", date);
  try {
     const hasPermission = await verifyPermissions();
     if (!hasPermission) {
       return;
     }
     const id = await Notifications.scheduleNotificationAsync({
       content: {
        title: "🐕 Walkies Call!",
        body: "Who’s ready for walkies? Your dog sure is! Let’s go make some tracks. 🐾",
         data: { screen: "Walk" },
       },
       trigger: {
         date: date,
         repeats: false,
       },
     });
     console.log("Notification set:", id);

     return id;
   } catch (error) {
     console.error("Error setting local notification:", error);
   }
  }

// export async function setLocalNotification(time) {
//   try {
//     const hasPermission = await verifyPermissions();
//     if (!hasPermission) {
//       return;
//     }
//     const id = await Notifications.scheduleNotificationAsync({
//       content: {
//         title: "Alarm to Walk Dog",
//         body: "It's time to walk your dog 🐕",
//         data: { screen: "Walk" },
//       },
//       trigger: {
//         hour: parseInt(time.split(":")[0]),
//         minute: parseInt(time.split(":")[1]),
//         repeats: true,
//       },
//     });
//     console.log("Notification set:", id);

//     return id;
//   } catch (error) {
//     console.error("Error setting local notification:", error);
//   }
// }

export async function cancelLocalNotification(id) {
  try {
    await Notifications.cancelScheduledNotificationAsync(id);
    console.log("Notification cancelled:", id);
  } catch (error) {
    console.error("Error cancelling notification:", error);
  }
}