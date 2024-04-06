import {StyleSheet, Text, View, ScrollView, Dimensions} from 'react-native';
import React, {useState} from 'react';
import {GlobalStyles} from '../constants/styles';
import WalkReport from '../components/Walk/WalkReport';
import SpendReport from '../components/Spend/SpendReport';
import Weather from '../components/Weather';
import {useFocusEffect, useIsFocused} from '@react-navigation/native';

export default function Home () {
  const {width, height} = Dimensions.get ('window');
  const [focused, setFocused] = useState (false);
  const isFocused = useIsFocused ();

  useFocusEffect (() => {
    if (!isFocused) {
      setFocused (true);
    }
  });

  return (
    <View style={styles.container}>
      <View style={{height: height * 0.2}}>
        <Weather />
      </View>
      {isFocused &&
        <ScrollView>
          <View style={{height: height * 0.4}}>
            <SpendReport />
          </View>
          <View
            style={{
              height: height * 0.4,
              backgroundColor: GlobalStyles.colors.peach,
              marginHorizontal: 10,
              borderRadius: 10,
              marginBottom: 10,
            }}
          >
            <WalkReport attribute="distance" />
          </View>
          <View style={{height: height * 0.4, backgroundColor: GlobalStyles.colors.lime,
              marginHorizontal: 10,
              borderRadius: 10,
              marginBottom: 10,}}>
            <WalkReport attribute="duration" />
          </View>
        </ScrollView>}
    </View>
  );
}

const styles = StyleSheet.create ({
  container: {
    flex: 1,
    backgroundColor: GlobalStyles.colors.white,
    justifyContent: 'center',
  },
  // summaryInfo: {
  //   flexDirection: "column",
  //   alignItems: "center",
  //   justifyContent: "space-evenly",
  //   marginLeft: 15,
  //   marginRight: 10,
  // },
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
});
