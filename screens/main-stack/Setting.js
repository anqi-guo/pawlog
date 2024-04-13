import { StyleSheet, Text, View, TouchableOpacity } from 'react-native'
import React from 'react'
import { useNavigation } from '@react-navigation/native'
import { Entypo } from '@expo/vector-icons';

export default function Setting() {
  const navigation = useNavigation();

  navigation.setOptions({ 
    title: "Reminder to Walk Dog",
    headerRight: () => (
      <TouchableOpacity onPress={() => navigation.navigate("EditItem", { item: null })}>
        <Entypo name="plus" size={24} color="black" style={{ marginRight: 2 }} />
      </TouchableOpacity>
    ), 
  });
  return (
    <View>
      <Text>Walk Dog Reminder</Text>

    </View>
  )
}

const styles = StyleSheet.create({})