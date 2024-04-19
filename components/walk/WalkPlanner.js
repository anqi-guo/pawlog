import {
  StyleSheet,
  Text,
  View,
  Dimensions,
  TextInput,
  Modal,
  TouchableOpacity,
  FlatList,
  Image,
  Platform,
  Keyboard,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import DateTimePicker from '@react-native-community/datetimepicker';
import {
  createPlanInDB,
  getPlanFromDB,
  getUserInfoFromDB,
  joinPlanInDB,
  updatePlanInDB,
  quitPlanFromDB,
  updateAlarmInDB,
  addAlarmToDB,
} from '../../firebase-files/firebaseHelper';
import {auth} from '../../firebase-files/firebaseSetup';
import {sendPushNotifications} from '../notification/PushNotification';
import {
  setLocalNotification,
  cancelLocalNotification,
} from '../notification/LocalNotification';
import {GlobalStyles} from '../../util/constants/styles';
import PressableButton from '../../util/UI/PressableButton';
import {ButtonStyles} from '../../util/constants/buttonStyles';

export default function WalkPlanner({visible, dismissModal, planId}) {
  const [creator, setCreator] = useState (null);
  const [startCity, setStartCity] = useState (null);
  const [startLocation, setStartLocation] = useState (null);
  const [participants, setParticipants] = useState ([]);
  const [isEditable, setIsEditable] = useState (true);
  const [isParticipant, setIsParticipant] = useState (false);
  const [showTimePicker, setShowTimePicker] = useState (false);
  const [showDatePicker, setShowDatePicker] = useState (false);
  const [time, setTime] = useState (null);
  const [date, setDate] = useState (null);

  useEffect (
    () => {
      async function getPlan () {
        const plan = await getPlanFromDB (planId);
        setCreator (plan.createdBy);
        setStartCity (plan.city);
        setStartLocation (plan.location);
        setIsEditable (plan.createdBy === auth.currentUser.uid);
        setDate (stringToDate (plan.date));
        setTime (stringToTime (plan.time));
        setIsParticipant (plan.participants.includes (auth.currentUser.uid));

        const participantsData = [];
        for (const participant of plan.participants) {
          const participantData = await getUserInfoFromDB (participant);
          participantsData.push ({
            userId: participant,
            userImage: participantData.profileImage,
          });
        }

        setParticipants (participantsData);
      }
      if (planId) {
        getPlan ();
      }
    },
    [planId]
  );

  function removeContent () {
    setStartCity (null);
    setStartLocation (null);
    setDate (null);
    setTime (null);
    setParticipants ([]);
    setIsEditable (true);
    setIsParticipant (false);
    setShowTimePicker (false);
    setShowDatePicker (false);
  }

  function getTrueDate () {
    const trueDate = new Date ();
    trueDate.setFullYear (date.getFullYear ());
    trueDate.setMonth (date.getMonth ());
    trueDate.setDate (date.getDate ());
    trueDate.setHours (time.getHours ());
    trueDate.setMinutes (time.getMinutes ());
    trueDate.setSeconds (0);
    return trueDate;
  }

  function validateInput () {
    if (!date || !time) {
      alert ('Invalid date and time');
      return false;
    }
    const trueDate = getTrueDate ();
    if (trueDate < new Date ()) {
      alert ('Invalid date and time');
      return false;
    } else if (!startCity || !startLocation) {
      alert ('Invalid location');
      return false;
    }
    return true;
  }

  async function submitHandler () {
    if (!validateInput ()) {
      return;
    }
    dismissModal ();
    removeContent ();
    const planId = await createPlanInDB ({
      date: dateToString (date),
      time: timeToString (time),
      city: startCity,
      location: startLocation,
    });

    const trueDate = getTrueDate ();
    const notificationId = await setLocalNotification (trueDate);
    await addAlarmToDB (planId, notificationId, trueDate);
  }

  async function updateHandler () {
    if (!validateInput ()) {
      return;
    }
    dismissModal ();
    removeContent ();
    updatePlanInDB (planId, {
      date: dateToString (date),
      time: timeToString (time),
      city: startCity,
      location: startLocation,
    });
    participants.forEach (participant => {
      participant.userId !== auth.currentUser.uid &&
        sendPushNotifications (participant.userId, {
          title: 'Walk Plan Update',
          body: `${dateToString (date)} ${timeToString (time)} ${startCity} - ${startLocation}.`,
        });
    });
    const trueDate = getTrueDate ();
    const notificationId = await setLocalNotification (trueDate);
    const oldNotificationId = await updateAlarmInDB (
      planId,
      notificationId,
      trueDate
    );
    await cancelLocalNotification (oldNotificationId);
  }

  function dateToString (date) {
    if (!date) {
      return null;
    }
    const year = date.getFullYear ();
    const month = date.getMonth () + 1;
    const day = date.getDate ();
    return `${year}-${month}-${day}`;
  }

  function timeToString (time) {
    if (!time) {
      return null;
    }
    const hours = time.getHours ();
    const minutes = time.getMinutes ();
    return `${hours}:${minutes}`;
  }

  function stringToDate (dateString) {
    const [year, month, day] = dateString.split ('-');
    return new Date (year, month - 1, day);
  }

  function stringToTime (timeString) {
    const [hours, minutes] = timeString.split (':');
    const time = new Date ();
    time.setHours (hours, minutes);
    return time;
  }

  function updateParticipantHandler () {
    if (isParticipant) {
      quitPlanFromDB (planId, auth.currentUser.uid);
    } else {
      joinPlanInDB (planId, auth.currentUser.uid);
    }
    sendPushNotifications (creator, {
      title: 'Walk Plan Update',
      body: isParticipant
        ? `${auth.currentUser.displayName} quit your walk!`
        : `${auth.currentUser.displayName} joined your walk!`,
    });
    dismissModal ();
  }

  function closeHandler () {
    dismissModal ();
    removeContent ();
  }

  return (
    <Modal visible={visible} transparent animationType="slide">
      <View style={styles.modalContainer}>
        <View style={styles.topContainer}>
          <View style={styles.planTitleContainer}>
            <Text style={styles.plannerTitle}>Dog Walk Planner</Text>
          </View>
          <View style={styles.inputContainer}>
            <View style={styles.inputLabel}>
              <Text style={styles.labelText}>City</Text>
            </View>
            {isEditable
              ? <TextInput
                  style={[styles.textContent, styles.inputContent]}
                  value={startCity}
                  onChangeText={setStartCity}
                  onFocus={() => {
                    setShowTimePicker (false);
                    setShowDatePicker (false);
                  }}
                />
              : <Text style={styles.textContent}>{startCity}</Text>}
          </View>
          <View style={styles.inputContainer}>
            <View style={styles.inputLabel}>
              <Text style={styles.labelText}>Place</Text>
            </View>
            {isEditable
              ? <TextInput
                  style={[styles.textContent, styles.inputContent]}
                  value={startLocation}
                  onChangeText={setStartLocation}
                  onFocus={() => {
                    setShowTimePicker (false);
                    setShowDatePicker (false);
                  }}
                />
              : <Text style={styles.textContent}>{startLocation}</Text>}
          </View>
          <View style={styles.inputContainer}>
            <View style={styles.inputLabel}>
              <Text style={styles.labelText}>When</Text>
            </View>
            {isEditable
              ? <View style={[styles.textContent, styles.inputContent]}>
                  <TouchableOpacity
                    onPress={() => {
                      setShowDatePicker (!showDatePicker);
                      setShowTimePicker (false);
                      Keyboard.dismiss ();
                    }}
                  >
                    <View>
                      {date
                        ? <Text>{dateToString (date)}</Text>
                        : <Text style={{color: 'grey'}}>Date</Text>}
                    </View>
                  </TouchableOpacity>
                  <TouchableOpacity
                    onPress={() => {
                      setShowTimePicker (!showTimePicker);
                      setShowDatePicker (false);
                      Keyboard.dismiss ();
                    }}
                  >
                    <View>
                      {time
                        ? <Text>{timeToString (time)}</Text>
                        : <Text style={{color: 'grey'}}>Time</Text>}
                    </View>
                  </TouchableOpacity>
                </View>
              : <Text style={styles.textContent}>
                  {dateToString (date)} {timeToString (time)}
                </Text>}
          </View>

          {planId &&
            <View style={styles.inputContainer}>
              <View style={styles.inputLabel}>
                <Text style={styles.labelText}>Who</Text>
              </View>
              <FlatList
                data={participants}
                renderItem={({item}) => (
                  <Image
                    source={
                      item.userImage
                        ? {uri: item.userImage}
                        : require ('../../assets/logo.png')
                    }
                    style={styles.image}
                  />
                )}
                keyExtractor={item => item.userId}
                style={styles.listContainer}
                horizontal={true}
              />
            </View>}
        </View>
        <View style={styles.middleContainer}>
          {showDatePicker &&
            <DateTimePicker
              value={date || new Date ()}
              mode="date"
              display="inline"
              themeVariant="light"
              onChange={(event, selectedDate) => {
                setDate (selectedDate);
                if (
                  Platform.OS === 'android' &&
                  (event.type === 'set' || event.type === 'dismissed')
                ) {
                  setShowDatePicker (false);
                }
              }}
            />}
          {showTimePicker &&
            <DateTimePicker
              value={time || new Date ()}
              mode="time"
              display="spinner"
              is24Hour={true}
              themeVariant="light"
              onChange={(event, selectedTime) => {
                setTime (selectedTime);
                if (
                  Platform.OS === 'android' &&
                  (event.type === 'set' || event.type === 'dismissed')
                ) {
                  setShowTimePicker (false);
                }
              }}
            />}
        </View>

        {
  (!showTimePicker && !showDatePicker) &&
  (isEditable
    ? (planId
        ? <View style={styles.bottomContainer}>
            <PressableButton
              customStyle={ButtonStyles.cancelButton}
              onPressFunction={closeHandler}
              children={'Close'}
            />
            <PressableButton
              customStyle={ButtonStyles.saveButton}
              onPressFunction={updateHandler}
              children={'Update'}
            />
          </View>
        : <View style={styles.bottomContainer}>
            <PressableButton
              customStyle={ButtonStyles.cancelButton}
              onPressFunction={closeHandler}
              children={'Close'}
            />
            <PressableButton
              customStyle={ButtonStyles.saveButton}
              onPressFunction={submitHandler}
              children={'Submit'}
            />
          </View>)
    : <View style={styles.bottomContainer}>
        <PressableButton
          customStyle={ButtonStyles.cancelButton}
          onPressFunction={closeHandler}
          children={'Close'}
        />
        <PressableButton
          customStyle={ButtonStyles.saveButton}
          onPressFunction={updateParticipantHandler}
          children={isParticipant ? 'Quit' : 'Join'}
        />
      </View>
  )
}
      </View>
    </Modal>
  );
}

const {width, height} = Dimensions.get ('window');

const styles = StyleSheet.create ({
  modalContainer: {
    flex: 1,
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: 'white',
    paddingVertical: height * 0.1,
    paddingHorizontal: width * 0.05,
  },
  inputContainer: {
    flexDirection: 'column',
    justifyContent: 'flex-start',
    marginBottom: 10,
    marginTop: 10,
  },
  inputLabel: {
    width: width * 0.15,
    mariginRight: 5,
    marginBottom: 5,
  },
  labelText: {
    fontWeight: 'bold',
    color: GlobalStyles.colors.dark_grey,
    fontSize: GlobalStyles.fontSizes.large,
  },
  inputContent: {
    borderWidth: 2,
    borderColor: GlobalStyles.colors.secondary,
    borderRadius: 5,
    paddingLeft: 3,
  },
  textContent: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: width * 0.8,
    paddingVertical: 5,
    paddingLeft: 3,
  },
  listContainer: {
    margin: 10,
  },
  image: {
    width: 50,
    height: 50,
    borderRadius: 25,
  },
  topContainer: {
    flex: 0.3,
  },
  middleContainer: {
    flex: 0.4,
    justifyContent: 'center',
  },
  bottomContainer: {
    flex: 0.1,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    width: '100%',
  },
  plannerTitle: {
    fontSize: GlobalStyles.fontSizes.extra_large,
    color: GlobalStyles.colors.dark_grey,
    fontWeight: 'bold',
  },
  planTitleContainer: {
    alignItems: 'center',
    marginVertical: 30,
  },
  cityLocationText:{
    paddingLeft: 3,
  },
});
