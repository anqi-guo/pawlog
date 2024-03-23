import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { GlobalStyles } from '../../constants/styles';

//Title banner/bar for section titles on screens

export default function TitleBar({titleName}) {
  return (
    <View style={styles.titleBar}>
      <Text style={styles.titleText}>{titleName}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  titleBar: {
    backgroundColor: GlobalStyles.colors.secondary,
    paddingVertical: GlobalStyles.paddings.normal, 
    alignItems: 'center', 
    justifyContent: 'center', 
    paddingLeft: GlobalStyles.paddings.normal, 
    paddingRight: GlobalStyles.paddings.normal, 
  },
  titleText: {
    fontSize: GlobalStyles.fontSizes.extra_large, 
    fontWeight: 'bold', 
    color: GlobalStyles.colors.white, 
  },
});