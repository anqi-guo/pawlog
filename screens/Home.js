import {StyleSheet, Text, View, ScrollView, Dimensions} from 'react-native';
import React, {useState, useEffect} from 'react';
import {GlobalStyles} from '../constants/styles';
import WalkReport from '../components/Walk/WalkReport';
import SpendReport from '../components/Spend/SpendReport';
import Weather from '../components/Weather';
import {useNavigation, useFocusEffect, useIsFocused} from '@react-navigation/native';
import * as Notifications from 'expo-notifications';
import { setupPushNotification } from "../components/PushNotification";
import {auth} from "../firebase-files/firebaseSetup";

export default function Home () {
  const {width, height} = Dimensions.get ('window');
  const [focused, setFocused] = useState (false);
  const isFocused = useIsFocused ();
  const navigation = useNavigation ();

  useFocusEffect (() => {
    if (!isFocused) {
      setFocused (true);
    }
  });

  useEffect(() => {
    const subscription = Notifications.addNotificationResponseReceivedListener(
      (response) => {
        const screenName = response.notification.request.content.data.screen;
        console.log("screenName:", screenName);
        navigation.navigate(screenName);
      }
    );
    return () => subscription.remove()
  }, [])

  return (
    <View style={styles.container}>
      <View style={{height: height * 0.15}}>
        <Weather />
      </View>
      {isFocused &&
        <ScrollView>
          <View style={{height: height * 0.4}}>
            <SpendReport />
          </View>
          <View
            style={[styles.walkReportContainer, {height: height * 0.4}]}
          >
            <WalkReport attribute="distance" />
          </View>
          <View
            style={[styles.walkReportContainer, {height: height * 0.4}]}
          >
            <WalkReport attribute="duration" />
          </View>
        </ScrollView>}
    </View>
  );
}

const styles = StyleSheet.create ({
  container: {
    flex: 1,
    backgroundColor: GlobalStyles.colors.accent,
    justifyContent: 'center',
  },
  iconContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginVertical: 20,
  },
  iconWithLabel: {
    flexDirection: 'column',
    justifyContent: 'space-evenly',
    alignItems: 'center',
  },
  iconLabel: {
    color: GlobalStyles.colors.secondary,
    fontWeight: 'bold',
  },
  titleItem: {
    fontWeight: 'bold',
    fontSize: GlobalStyles.fontSizes.large,
    alignSelf: 'center',
    margin: 10,
  },
  walkReportContainer: {
    backgroundColor: GlobalStyles.colors.white,
    marginHorizontal: 10,
    borderRadius: 10,
    marginBottom: 10,
  },
});
