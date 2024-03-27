// To do:
// 1, Add styles(colors and fonts from GlobalStyles) to the screens.
// 2, Add icons to the bottom tabs.

import { StatusBar } from "expo-status-bar";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import {
  createDrawerNavigator,
  DrawerContentScrollView,
  DrawerItemList,
  DrawerItem,
} from "@react-navigation/drawer";
import { FontAwesome } from "@expo/vector-icons";
import { StyleSheet, View } from "react-native";
import React, { useCallback } from "react";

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
import EditItem from "./screens/EditItem";
import WalkRecord from "./screens/WalkRecord";
import WalkReport from "./components/Walk/WalkReport";
import LogIn from "./screens/LogIn";
import SignUp from "./screens/SignUp";
import * as SplashScreen from "expo-splash-screen";
import { useFonts } from "expo-font";
import ItemsProvider from "./store/items-contex";

const Stack = createNativeStackNavigator();
const BottomTabs = createBottomTabNavigator();
const Drawer = createDrawerNavigator();

function CustomDrawerContent(props) {
  return (
    <DrawerContentScrollView {...props}>
      <DrawerItemList {...props} />
      <DrawerItem
        label="My Profile"
        onPress={() => {
          props.navigation.navigate("MyProfile");
        }}
      />
      <DrawerItem
        label="My Photos"
        onPress={() => {
          props.navigation.navigate("MyPhotos");
        }}
      />
      <DrawerItem
        label="My Walks"
        onPress={() => {
          props.navigation.navigate("MyWalks");
        }}
      />
    </DrawerContentScrollView>
  );
}

function OverviewTabs() {
  return (
    <BottomTabs.Navigator>
      <BottomTabs.Screen
        name="Home"
        component={Home}
        options={{
          headerShown: false,
          tabBarIcon: ({ color, size }) => (
            <FontAwesome name="home" color={color} size={20} />
          ),
        }}
      />
      <BottomTabs.Screen
        name="Walk"
        component={Walk}
        options={{
          headerShown: false,
          tabBarIcon: ({ color, size }) => (
            <FontAwesome name="paw" color={color} size={20} />
          ),
        }}
      />
      <BottomTabs.Screen
        name="Spend"
        component={Spend}
        options={{
          headerShown: false,
          tabBarIcon: ({ color, size }) => (
            <FontAwesome name="money" color={color} size={20} />
          ),
        }}
      />
      <BottomTabs.Screen
        name="Notification"
        component={Notification}
        options={{
          headerShown: false,
          tabBarIcon: ({ color, size }) => (
            <FontAwesome name="bell" color={color} size={20} />
          ),
        }}
      />
    </BottomTabs.Navigator>
  );
}

// Later change to custom drawer icon without header text.
function DrawerNavigation() {
  return (
    <Drawer.Navigator
      drawerContent={(props) => <CustomDrawerContent {...props} />}
    >
      <Drawer.Screen name="Overview" component={OverviewTabs} />
      {/* <Drawer.Screen name="My Profile" component={MyProfile} /> */}
      {/* <Drawer.Screen name="My Photos" component={MyPhotos} /> */}
      {/* <Drawer.Screen name="My Spending" component={MySpending} /> */}
    </Drawer.Navigator>
  );
}

SplashScreen.preventAutoHideAsync();

export default function App() {
  const [fontsLoaded, fontError] = useFonts({
    roboto: require("./assets/fonts/Roboto-Light.ttf"), // Load the font file
  });

  const onLayoutRootView = useCallback(async () => {
    if (fontsLoaded || fontError) {
      await SplashScreen.hideAsync();
    }
  }, [fontsLoaded, fontError]);

  if (!fontsLoaded && !fontError) {
    return null;
  }
  return (
    <View style={styles.container} onLayout={onLayoutRootView}>
      <StatusBar style="auto" />
      <ItemsProvider>
        <NavigationContainer>
          <Stack.Navigator>
            <Stack.Screen
              name="Start"
              component={Start}
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="SignUp"
              component={SignUp}
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="LogIn"
              component={LogIn}
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="Back"
              component={DrawerNavigation}
              options={{ headerShown: false }} // Hide the header for the Main screen
            />
            <Stack.Screen name="MyWalks" component={MyWalks} />
            <Stack.Screen name="MySpending" component={MySpending} />
            <Stack.Screen name="MyProfile" component={MyProfile} />
            <Stack.Screen name="MyPhotos" component={MyPhotos} />
            <Stack.Screen
              name="AddItem"
              component={AddItem}
              options={{
                // presentation: "modal"
                title: "Add Item",
              }}
            />
            <Stack.Screen
              name="EditItem"
              component={EditItem}
              options={{
                // headerShown: true,
                title: "Edit Item",
                headerStyle: {
                  //backgroundColor: colors.secondary,
                },
                // headerTintColor: colors.white,
              }}
            />
            <Stack.Screen name="Walk Record" component={WalkRecord} />
            <Stack.Screen name="Walk Report" component={WalkReport} />
          </Stack.Navigator>
        </NavigationContainer>
      </ItemsProvider>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    //backgroundColor: GlobalStyles.colors.primary,
    justifyContent: "center",
  },
});
