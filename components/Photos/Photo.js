import React, { useState } from "react";
import {
  View,
  Text,
  Image,
  TouchableHighlight,
  StyleSheet,
  Alert,
  Dimensions,
  Modal
} from "react-native";
import { deletePhoto } from "../../firebase-files/photoService";
import useAddress from "../../util/useAddress";
import { add } from "@shopify/react-native-skia";

const Photo = ({ photo, onDeleted }) => {
  const address = useAddress(photo.location.latitude, photo.location.longitude);
  const width = Dimensions.get("window").width;
  const [isFullScreen, setIsFullScreen] = useState(false);

  // Function to delete the photo
/*   const handleDelete = async () => {
    try {
      await deletePhoto(photo.id); // Call deletePhoto with the photo's ID
      Alert.alert("Deleted", "The photo has been deleted successfully.", [
        { text: "OK", onPress: () => onDeleted(photo.id) }, // Call the onDeleted function passed as a prop
      ]);
    } catch (error) {
      Alert.alert("Error", "Failed to delete the photo.");
    }
  }; */

  const handleDelete = () => {
    // Show confirmation dialog
    Alert.alert(
      "Confirm Delete",
      "Are you sure you want to delete the photo?",
      [
        // User presses "No", do nothing
        {
          text: "No",
          onPress: () => console.log("Cancel Pressed"),
          style: "cancel"
        },
        // User presses "Yes", proceed with deletion
        { text: "Yes", onPress: () => onDeleted(photo.id) }
      ],
      { cancelable: false } // Prevents the alert from being dismissed by tapping outside of the alert box
    );
  };

  function fullImageHandler() {
    setIsFullScreen(true);
  }

  return (
    <View>
    <TouchableHighlight 
      onPress={fullImageHandler}
      onLongPress={handleDelete}
    >
      <Image 
        source={{ uri: photo.imageUrl }} 
        style={{width:width/3, height:width/3}} 
        />
    </TouchableHighlight>
    <Modal visible={isFullScreen} animationType="fade">
      <TouchableHighlight 
        onPress={() => setIsFullScreen(false)} 
        style={styles.modalContainer}
      >
        <Image 
          source={{ uri: photo.imageUrl }} 
          style={styles.fullScreenImage} 
          resizeMode="contain"   
        />
      </TouchableHighlight>
      <View style={styles.address}>
        <Text>📍{address}</Text>
      </View>
    </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  photoContainer: {
    marginBottom: 20,
    alignItems: "center",
  },
  image: {
    width: 100,
    height: 100,
  },
  button: {
    marginTop: 10,
    backgroundColor: "blue",
    padding: 10,
    borderRadius: 5,
  },
  buttonText: {
    color: "white",
  },
  modalContainer: {
    flex: 1,
    backgroundColor: 'black',
    justifyContent: 'center',
    alignItems: 'center',
  },
  fullScreenImage: {
    width: Dimensions.get('window').width,
    height: Dimensions.get('window').height,
  },
  address: {
    position: 'absolute',
    top: 130,
    left: 40,
    backgroundColor: 'white',
    padding: 10,
  },
});

export default Photo;
