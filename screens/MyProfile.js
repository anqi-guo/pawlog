import {StyleSheet, Text, View, Image, TextInput} from 'react-native';
import React from 'react';
import IconButton from '../components/UI/IconButton';
import {FontAwesome} from '@expo/vector-icons';
import {GlobalStyles} from '../constants/styles';
import {useState} from 'react';
import PressableButton from '../components/UI/PressableButton';
import { ButtonStyles } from '../constants/buttonStyles';

export default function MyProfile () {
  const [email, setEmail] = useState ('');
  const [phoneNum, setPhoneNum] = useState ('');
  const [userName, setUserName] = useState ('');

  const [errors, setErrors] = useState ({email: false, phoneNum: false});

  //validate user inputs (email and phone number)
  const validateInputs = () => {
    let isValid = true;
    let errors = {};

    // Validate email input
    const emailRegex = /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/;
    if (!email || !emailRegex.test (email)) {
      errors.email = true;
      isValid = false;
    }

    // Validate phone number
    const phoneRegex = /^\d{10}$/;
    if (!phoneNum || !phoneRegex.test (phoneNum)) {
      errors.phoneNum = true;
      isValid = false;
    }

    setErrors (errors);
    return isValid;
  };

  const updateHandler = () => {
    return;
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
        <Text style={styles.secondary_title}>User Name</Text>
        <TextInput
          style={styles.userInfoBox}
          onChangeText={text => setUserName (text)}
          value={userName}
          keyboardType="default"
          label="username"
        />
        <Text style={styles.secondary_title}>Email</Text>
        <TextInput
          style={styles.userInfoBox}
          onChangeText={text => setEmail (text)}
          value={email}
          keyboardType="default"
          label="Email"
        />
        <Text style={styles.secondary_title}>Phone</Text>
        <TextInput
          style={styles.userInfoBox}
          onChangeText={text => setPhoneNum (text)}
          value={phoneNum}
          keyboardType="numeric"
          label="Email"
        />
        {/* User's info will go here */}
      </View>

      <View style={styles.buttonBox}>
      <PressableButton
              customStyle={ButtonStyles.saveButton}
              onPressFunction={updateHandler}
              children={'Update'}
            />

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
  },
  buttonBox:{
    flex:1,
    flexDirection: 'column',
    marginTop: 30,
    alignItems:'center',
  }
});
