import { StyleSheet, Text, View, TextInput, Alert } from "react-native";
import React, { useContext, useLayoutEffect } from "react";
import IconButton from "../components/UI/IconButton";
import { useNavigation } from "@react-navigation/native";
import Button from "../components/UI/Button";
import { ItemsContext } from "../store/items-contex";
import ItemForm from "../components/ManageItem/ItemForm";
import { ButtonStyles } from "../constants/buttonStyles";
import { GlobalStyles } from "../constants/styles";

export default function AddItem() {
  
  return (
    <ItemForm />
  );
}

/* 
export default function AddItem({ route }) {
  const costsCtx = useContext(ItemsContext);
  const navigation = useNavigation();
  const editedId = route.params?.itemId;
  const isEditing = !!editedId;

  useLayoutEffect(() => {
    navigation.setOptions({ title: isEditing ? "Edit An Item" : "Add An Item" });
  }, [navigation, isEditing]);

  function deleteHandler() {
    Alert.alert ('Delete', 'Are you sure you want to delete this item?', [
      {
        text: 'No',
        onPress: () => console.log ('No delete Pressed'),
      },
      {
        text: 'Yes',
        onPress: () => {
          costsCtx.removeItem(editedId);
          navigation.goBack();
        },
      },
    ]);
  }

  function cancelHandler() {
    navigation.goBack();
  }

  function saveHandler() {
    if (isEditing) {
      costsCtx.updateItem(editedId, {
        title: "Updated",
        amount: 100,
        date: new Date("2024-03-06"),
      });
    } else {
      costsCtx.addItem({
        itemData: {
          // Wrap the item object within an object under the key `itemData`
          title: "New",
          amount: 100,
          date: new Date("2024-03-20"),
        },
      });
    }
    navigation.goBack();
  }

  return (
    <View style={styles.container}>

      <View style={styles.itemBox}>
      <ItemForm />
      </View>
     
       <View style={styles.buttonContainer}>
        <View style={styles.buttonBox}>
          <Button
            customStyle={ButtonStyles.cancelButton}
            onPressFunction={cancelHandler}
            children={'Cancel'}
          />
          <Button
            customStyle={ButtonStyles.saveButton}
            onPressFunction={saveHandler}
            children={'Save'}
          />
        </View>
      </View> 

      <View style={styles.deleteArea}>
      {isEditing && (
  <>
    <IconButton
      icon="trash"
      size={20}
      color={GlobalStyles.colors.dark_grey}
      onPress={deleteHandler}
    />
      <Text style={styles.deleteText}>Delete the Spending Record</Text>
  </>
)}
      </View> 
 
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: GlobalStyles.colors.primary,
    justifyContent: 'space-between',
  },
  itemBox:{
    flex: 4,
    justifyContent: 'space-between',
    margin: 10,
  },
  buttonContainer: {
    flex: 3,
    flexDirection: 'column',
  },
  buttonBox: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
    justifyContent: 'space-around',
  },
  deleteArea:{
    flex: 1,
    alignItems: 'center',
    flexDirection: 'column',
    justifyContent: 'space-evenly',
  },
  deleteText:
  { color: GlobalStyles.colors.dark_grey,
    marginTop: 10,
  }
});
 */