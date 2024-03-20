import { StatusBar } from "expo-status-bar";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createDrawerNavigator } from "@react-navigation/drawer";

import Start from "./screens/Start";
import AddItem from "./screens/AddItem";
import Home from "./screens/Home";
import MySpending from "./screens/MySpending";
import MyWalks from "./screens/MyWalks";
import Walk from "./screens/Walk";
import Spend from "./screens/Spend";
import Notification from "./screens/Notification";
import MyProfile from "./screens/MyProfile";
import MyPhotos from "./screens/MyPhotos";

const Stack = createNativeStackNavigator();
const BottomTabs = createBottomTabNavigator();
const Drawer = createDrawerNavigator();

function OverviewTabs() {
  return (
    <BottomTabs.Navigator>
      <BottomTabs.Screen name="Home" component={Home} />
      <BottomTabs.Screen name="Walk" component={Walk} />
      <BottomTabs.Screen name="Spend" component={Spend} />
      <BottomTabs.Screen name="Notification" component={Notification} />
    </BottomTabs.Navigator>
  );
}

function DrawerNavigation() {
  return (
    <Drawer.Navigator>
      <Drawer.Screen name="Overview" component={OverviewTabs} />
      <Drawer.Screen name="MyProfile" component={MyProfile} />
      <Drawer.Screen name="MyPhotos" component={MyPhotos} />
    </Drawer.Navigator>
  );
}

export default function App() {
  return (
    <>
      <StatusBar style="auto" />
      <NavigationContainer>
        <Stack.Navigator>
          {/* <Stack.Screen name="Start" component={Start} /> */}
          <Stack.Screen name="Main" component={DrawerNavigation} />
          <Stack.Screen name="MyWalks" component={MyWalks} />
          <Stack.Screen name="MySpending" component={MySpending} />
          <Stack.Screen name="AddItem" component={AddItem} />
        </Stack.Navigator>
      </NavigationContainer>
    </>
  );
}
