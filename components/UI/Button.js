import { Pressable, StyleSheet, Text, View } from "react-native";
import React from "react";
import { GlobalStyles } from "../../constants/styles";
import {ButtonStyles} from "../../constants/buttonStyles";

export default function Button({ customStyle, onPressFunction, children}) {
  return (
    <Pressable
      android_ripple={{color: GlobalStyles.colors.primary}}
      onPress={onPressFunction}
      style={({ pressed }) => [
        ButtonStyles.defaultButton,
        customStyle,
        pressed && styles.pressed,
      ]}
    >
     <Text style={ButtonStyles.buttonTitle}>{children}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({

});
