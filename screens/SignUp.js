import { StyleSheet, Text, View, Image, TextInput, BackHandler } from 'react-native'
import React, { useState } from 'react'
import {GlobalStyles} from '../constants/styles';
import {FontAwesome} from '@expo/vector-icons';
import PressableButton from '../components/UI/PressableButton';
import { ButtonStyles } from '../constants/buttonStyles';
import { useNavigation } from '@react-navigation/native';
import { TouchableOpacity } from 'react-native';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../firebase-files/firebaseSetup';

export default function SignUp() {
  const [email, setEmail] = useState ('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const navigation = useNavigation();

  const handleBackPress = () => {
    BackHandler.exitApp();
    return true; // Returning true prevents default behavior (going back)
  };

  async function signUpHandler() {
    if (!email || !password || !confirmPassword) {
      alert('Please fill in all fields');
      return;
    }

    if (password !== confirmPassword) {
      alert('Passwords do not match');
      return;
    }
    try {
      await createUserWithEmailAndPassword(auth, email, password);
      navigation.replace('Back');
    } catch (error) {
      if (error.code === 'auth/email-already-in-use') {
        alert('Email already in use');
      } else {
        alert('Something went wrong. Please try again');
      }
    }
  }


  return (
    <View style={styles.container}>
      <View style={styles.imageContainer}>
        <Image
          source={require ('../assets/user_image.png')}
          style={styles.imageStyle}
        />
        <FontAwesome
          name="camera"
          color={GlobalStyles.colors.secondary}
          size={20}
          style={styles.cameraLogoStyle}
        />
      </View>

      <View style={styles.infoContainer}>
        <Text style={styles.secondary_title}>Email</Text>
        <TextInput
          style={styles.userInfoBox}
          onChangeText={text => setEmail (text)}
          value={email}
          keyboardType="default"
        />
        <Text style={styles.secondary_title}>Password</Text>
        <TextInput
          style={styles.userInfoBox}
          onChangeText={text => setPassword (text)}
          value={password}
          keyboardType="default"
          secureTextEntry={true}
        />
        <Text style={styles.secondary_title}>Confirm Password</Text>
        <TextInput
          style={styles.userInfoBox}
          onChangeText={text => setConfirmPassword (text)}
          value={confirmPassword}
          keyboardType="default"
          secureTextEntry={true}
        />
        {/* User's info will go here */}
      </View>
    
      <View style={styles.buttonContainer}>
        <View style={{flexDirection: "row"}}>
          <TouchableOpacity
            style={{backgroundColor: "blue", padding: 10, borderRadius: 5, marginRight:40}}
            onPress={handleBackPress}
            >
            <Text style={{fontSize: 15, color:"white"}}>Cancel</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={{backgroundColor: "blue", padding: 10, borderRadius: 5}}
            onPress={signUpHandler}
            >
            <Text style={{fontSize: 15, color:"white"}}>Register</Text>
          </TouchableOpacity>
        </View>
        <TouchableOpacity 
          onPress={() => navigation.replace('LogIn')}
          style={styles.loginButton}
          >
          <Text style={styles.loginButtonText}>Already have an account? Log in</Text>
        </TouchableOpacity>
      </View>
      
    </View>
  );
}

const styles = StyleSheet.create ({
  container: {
    flex: 1,
    backgroundColor: GlobalStyles.colors.white,
    justifyContent: 'center',
  },
  imageStyle: {
    width: 200,
    height: 200,
    borderRadius: 100, // Make the image circular
  },
  imageContainer: {
    position: 'relative', // This enables absolute positioning for the children
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 30,
  },
  cameraLogoStyle: {
    position: 'absolute', // Position the camera icon absolutely
    bottom: -2, // move icon down a bit
    right: 135, //move icon left
  },
  infoContainer: {
    flex: 5,
    flexDirection: 'column',
    justifyContent: 'space-arond',
    marginTop: 30,
    marginLeft:15,
    marginRight:10,
  },
  secondary_title: {
    fontSize: 16,
    color: GlobalStyles.colors.dark_grey,
    fontWeight: 'bold',
    marginBottom: 10,
    marginLeft: 4,
  },
  userInfoBox: {
    height: 40,
    borderWidth: 2,
    borderColor: GlobalStyles.colors.secondary,
    borderRadius: 5,
    fontSize: GlobalStyles.fontSizes.large,
    width: '100%',
    justifyContent: 'center',
    marginBottom: 20,
    color: GlobalStyles.colors.secondary,
    backgroundColor: GlobalStyles.colors.white,
    padding: 10
  },
  buttonBox:{
    flex:1,
    flexDirection: 'column',
    marginTop: 30,
    alignItems:'center',
  },
  buttonContainer: {
    alignItems: 'center',
    marginBottom: 120, // Adjust this value to set the desired spacing from the inputs
  },
  loginButton: {
    marginTop: 20,
    padding: 10,
    borderRadius: 5,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loginButtonText: {
    color: "green",
    fontSize: 18,
  },
});
