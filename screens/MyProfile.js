import {StyleSheet, Text, View, TouchableOpacity, Image} from 'react-native';
import React from 'react';
import {GlobalStyles} from '../constants/styles';
import {auth} from '../firebase-files/firebaseSetup';
import {deleteUser, signOut} from 'firebase/auth';
import PressableButton from '../components/UI/PressableButton';
import {ButtonStyles} from '../constants/buttonStyles';
import { deleteUserFromDB } from '../firebase-files/firebaseHelper';

export default function MyProfile () {
  const displayName = auth.currentUser.displayName;
  const email = auth.currentUser.email;

  async function deleteHandler () {
    try {
      await deleteUserFromDB ();
      await deleteUser (auth.currentUser);
      await signOut (auth);
      console.log ('User deleted from auth');
    } catch (error) {
      console.log (error.message);
    }
  }

  async function signOutHandler () {
    try {
      await signOut (auth);
      console.log ('User signed out');
    } catch (error) {
      console.log (error.message);
    }
  }

  return (
    <View style={styles.container}>
      <Image
        source={require ('../assets/logo.png')} // Local image
        style={styles.imageStyle}
      />
      <View style={styles.infoContainer}>
        <Text style={styles.secondary_title}>User Name</Text>
        <Text style={styles.content}>{displayName}</Text>
        <Text style={styles.secondary_title}>Email</Text>
        <Text style={styles.content}>{email}</Text>
      </View>
      <View style={styles.buttonContainer}>
        <PressableButton
          customStyle={ButtonStyles.saveButton}
          onPressFunction={signOutHandler}
          children={'Sign Out'}
        />
        <PressableButton
          customStyle={ButtonStyles.cancelButton}
          onPressFunction={deleteHandler}
          children={'Delete'}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create ({
  container: {
    flex: 1,
  },
  imageStyle: {
    alignSelf: 'center',
    marginTop: 50,
    width: 250,
    height: 250,
    borderRadius: 100, // Make the image circular
  },
  infoContainer: {
    marginVertical: 10,
    marginHorizontal: 30,
  },
  secondary_title: {
    fontSize: 16,
    marginVertical: 10,
    color: GlobalStyles.colors.dark_grey,
    fontWeight: 'bold',
  },
  content: {
    backgroundColor: 'white',
    padding: 10,
    fontSize: 14,
    color: GlobalStyles.colors.dark_grey,
  },
  buttonContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-evenly',
    marginBottom: 80,
  },
  button: {
    backgroundColor: GlobalStyles.colors.secondary,
    padding: 10,
    width: 120,
  },
  buttonText: {
    color: 'white',
    textAlign: 'center',
  },
});
