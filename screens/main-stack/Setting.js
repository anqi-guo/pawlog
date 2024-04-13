import { StyleSheet, Text, View, TouchableOpacity } from 'react-native'
import React, { useState } from 'react'
import { useNavigation } from '@react-navigation/native'
import { Entypo } from '@expo/vector-icons';
import Alarm from '../../components/setting/Alarm';

export default function Setting() {
  const navigation = useNavigation();
  const [modalVisible, setModalVisible] = useState(false);

  navigation.setOptions({ 
    title: "Alarm to Walk Dog",
    headerRight: () => (
      <TouchableOpacity onPress={() => setModalVisible(true)}>
        <Entypo name="plus" size={24} color="black" style={{ marginRight: 2 }} />
      </TouchableOpacity>
    ), 
  });
  return (
    <View>
      <Alarm 
        visible={modalVisible} 
        dismissModal={() => setModalVisible(false)}
      />
      <Text>Walk Dog Reminder</Text>
    </View>
  )
}

const styles = StyleSheet.create({})