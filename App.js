import { StatusBar } from "expo-status-bar";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";

import Start from "./screens/Start";
import AddItem from "./screens/AddItem";
import Home from "./screens/Home";
import MySpending from "./screens/MySpending";
import MyWalks from "./screens/MyWalks";
import Walk from "./screens/Walk";
import Spend from "./screens/Spend";
import Notification from "./screens/Notification";

const Stack = createNativeStackNavigator();
const BottomTabs = createBottomTabNavigator();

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

export default function App() {
  return (
    <>
      <StatusBar style="auto" />
      <NavigationContainer>
        <Stack.Navigator>
          {/* <Stack.Screen name="Start" component={Start} /> */}
          <Stack.Screen name="Overview" component={OverviewTabs} />
          <Stack.Screen name="MyWalks" component={MyWalks} />
          <Stack.Screen name="MySpending" component={MySpending} />
          <Stack.Screen name="AddItem" component={AddItem} />
        </Stack.Navigator>
      </NavigationContainer>
    </>
  );
}
