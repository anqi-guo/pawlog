import { StyleSheet, Text, View, TextInput } from "react-native";
import React, { useContext, useLayoutEffect } from "react";
import IconButton from "../components/UI/IconButton";
import { useNavigation } from "@react-navigation/native";
import Button from "../components/UI/Button";
import { ItemsContext } from "../store/items-contex";
import ItemForm from "../components/ManageItem/ItemForm";
import { ButtonStyles } from "../constants/buttonStyles";

export default function AddItem({ route }) {
  const costsCtx = useContext(ItemsContext);
  const navigation = useNavigation();
  const editedId = route.params?.itemId;
  const isEditing = !!editedId;

  useLayoutEffect(() => {
    navigation.setOptions({ title: isEditing ? "Edit Item" : "Add An Item" });
  }, [navigation, isEditing]);

  function deleteHandler() {
    costsCtx.removeItem(editedId);
    navigation.goBack();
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
    <View>
      <ItemForm />
      <View>
        <Button style={ButtonStyles.cancelButton} onPress={cancelHandler}>Cancel</Button>
        <Button style={ButtonStyles.saveButton} onPress={saveHandler}>Save</Button>
      </View>
      {isEditing && (
        <IconButton
          icon="trash"
          size={50}
          color="red"
          onPress={deleteHandler}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({});
