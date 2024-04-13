import { StyleSheet, Text, View, Modal, Dimensions } from 'react-native'
import React from 'react'
import { GlobalStyles } from '../../util/constants/styles';
import PressableButton from '../../util/UI/PressableButton';
import { ButtonStyles } from '../../util/constants/buttonStyles';

export default function Alarm({ visible, dismissModal }) {
  function saveHandler() {
    console.log("Save Alarm");
    dismissModal();
  }
  function cancelHandler() {
    console.log("Cancel Alarm");
    dismissModal();
  }
  return (
    <Modal 
      visible={visible} 
      transparent={true}
      animationType="slide"
    >
      <View style={styles.container}>
        <View style={styles.topButtonContainer}>
          <PressableButton
            customStyle={ButtonStyles.cancelButton}
            onPressFunction={cancelHandler}
            children={"Cancel"}
          />
          <PressableButton
            customStyle={ButtonStyles.saveButton}
            onPressFunction={saveHandler}
            children={"Save"}
          />
        </View>
        <Text>Alarm</Text>
      </View>
    </Modal>
  )
}

const { width, height } = Dimensions.get("window");

const styles = StyleSheet.create({
  container: {
    flex: 1,
    //justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: GlobalStyles.colors.white,
    marginTop: height * 0.5,
  },
  topButtonContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: width * 0.9,
    marginVertical: 20
  },
  closeButton: {
    backgroundColor: GlobalStyles.colors.secondary,
    padding: 10,
    borderRadius: 5
  },
  saveButton: {
    backgroundColor: GlobalStyles.colors.secondary,
    padding: 10,
    borderRadius: 5
  }
})