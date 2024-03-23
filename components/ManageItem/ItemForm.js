import {StyleSheet, Text, TextInput, View, Alert} from 'react-native';
import {GlobalStyles} from '../../constants/styles';
import DropDownPicker from 'react-native-dropdown-picker';
import DateTimePicker from '@react-native-community/datetimepicker';
import Button from '../../components/UI/Button';
import {ButtonStyles} from '../../constants/buttonStyles';
import {useState, useContext} from 'react';
import {useNavigation} from '@react-navigation/native';
import {ItemsContext} from '../../store/items-contex';
import {useEffect} from 'react';
import {FontAwesome} from '@expo/vector-icons';
import {
  writeToDB,
  updateToDB,
  deleteFromDB,
} from '../../firebase-files/firebaseHelper';

export default function ItemForm (item) {
  const navigation = useNavigation ();

  /*   const costsCtx = useContext (ItemsContext); 
  const editedId = route.params && route.params.itemId;
  const isEditing = !!editedId; */

  const [category, setCategory] = useState (null);
  const [price, setPrice] = useState ('');
  const [show, setShow] = useState (false); //use state for showing calender or not
  const [inputDate, setInputDate] = useState (new Date ()); //default the caldendar to show current date
  const [isFirst, setisFirst] = useState (false); //use state for whether calendar set by user for 1st time, default is false

  //State variable that specifies whether the picker is open.
  const [open, setOpen] = useState (false);
  //drop down picker items
  const [categoryItems, setCategoryItems] = useState ([
    {label: 'Food', value: 'Food'},
    {label: 'Toy', value: 'Toy'},
    {label: 'Grooming', value: 'Grooming'},
    {label: 'Health', value: 'Health'},
    {label: 'Supplies', value: 'Supplies'},
  ]);

  useEffect (() => {
    if (item) {
      setCategory (item.category);
      setPrice (item.price);
      setInputDate (new Date (item.date));
      setisFirst (true);
      navigation.setOptions ({title: 'Edit Item'});
    }
  }, []);

  //function for showing calendar
  const showDatePicker = () => {
    setShow (true);
    setisFirst (true);
  };

  //calendar change handler
  const onChange = (event, selectedDate) => {
    const pickedDate = selectedDate;
    setInputDate (pickedDate);
    setShow (false); //hide calender after use
  };

  //handle cancel
  function cancelHandler () {
    navigation.goBack ();
  }

  //handle "save"
  const saveHandler = () => {
    //validate duration input
    if (!category) {
      Alert.alert ('Please select a category!');
      return;
    }
    //validate cost(price) input
    if (!price || isNaN (price) || price <= 0) {
      Alert.alert ('Please enter a valid cost!');
      return;
    }
    //validate there is a date input
    if (isFirst == false) {
      Alert.alert ('Please selete a date!');
      return;
    }

    let spendingItem = {
      category,
      price,
      date: inputDate.toDateString (),
    };

    //if there is an item, process "Edit", whether save changes or go back
    if (item) {
      Alert.alert (
        'Important',
        'Are you sure you want to save these changes?',
        [
          {
            text: 'No',
            onPress: () => console.log ('No Save Pressed'),
          },
          {
            text: 'Yes',
            onPress: () => {
              updateToDB (item.id, spendingItem);
              navigation.goBack ();
            },
          },
        ]
      );
    } else {
      writeToDB (spendingItem); //add a spending to database
      navigation.goBack (); //go back to previous page after "save"
    }
  };

  //"Delete" activity handler
  const handleDelete = () => {
    Alert.alert ('Delete', 'Are you sure you want to delete this item?', [
      {
        text: 'No',
        onPress: () => console.log ('No delete Pressed'),
      },
      {
        text: 'Yes',
        onPress: () => {
          deleteFromDB (item.id);
          navigation.goBack ();
        },
      },
    ]);
  };

  //Add "Delete" button to navigation and handle delete action
  useEffect (() => {
    if (item) {
      <View style={styles.deleteArea}>
        <View>
          <FontAwesome
            icon="trash"
            size={20}
            color={GlobalStyles.colors.dark_grey}
            onPress={handleDelete}
          />
          <Text style={styles.deleteText}>Delete the Spending Record</Text>
        </View>

      </View>;

      /*         navigation.setOptions ({
          headerRight: () => (
            <Button
              onPressFunction={() => {
                handleDelete ();
              }}
              customStyle={{marginRight: 10}}
            >
              <FontAwesome
                name="trash"
                size={GlobalStyles.fontSizes.large}
                color={GlobalStyles.colors.white}
              />
            </Button>
          ),
        }); */
    }
  }, []);

  /* 
  function saveHandler () {
    if (isEditing) {
      costsCtx.updateItem (editedId, {
        title: 'Updated',
        amount: 100,
        date: new Date ('2024-03-06'),
      });
    } else {
      costsCtx.addItem ({
        itemData: {
          // Wrap the item object within an object under the key `itemData`
          title: 'New',
          amount: 100,
          date: new Date ('2024-03-20'),
        },
      });
    }
    navigation.goBack ();
  }
 */
  return (
    <View style={styles.container}>
      <View style={styles.pageItems}>
        <Text style={styles.secondary_title}>Category</Text>
        <DropDownPicker
          open={open}
          value={category}
          items={categoryItems}
          setOpen={setOpen}
          setValue={setCategory}
          setItems={setCategoryItems}
          placeholder="Select A Category"
          placeholderStyle={{
            fontSize: GlobalStyles.fontSizes.large,
            color: GlobalStyles.colors.secondary,
          }}
          style={{
            marginBottom: 20,
          }}
          labelStyle={{
            fontSize: GlobalStyles.fontSizes.normal,
          }}
        />

        <Text style={styles.secondary_title}>Spend(dollar)</Text>
        <TextInput
          style={styles.costAndDateBox}
          onChangeText={text => setPrice (text)}
          value={price}
          keyboardType="numeric"
          label="Spend(dollar)"
        />

        <Text style={styles.secondary_title}>Date</Text>
        <View style={styles.costAndDateBox}>
          <TextInput style={styles.dateText} onPressIn={showDatePicker}>
            {!isFirst ? '' : inputDate.toDateString ()}
          </TextInput>
        </View>

        {show &&
          <DateTimePicker
            display="inline"
            testID="dateTimePicker"
            value={inputDate}
            mode={'date'}
            is24Hour={true}
            onChange={onChange}
          />}
      </View>

      {!show &&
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
        </View>}

      {/*       <View style={styles.deleteArea}>
        {isEditing &&
          <View>
            <IconButton
              icon="trash"
              size={20}
              color={GlobalStyles.colors.dark_grey}
              onPress={deleteHandler}
            />
            <Text style={styles.deleteText}>Delete the Spending Record</Text>
          </View>}
      </View> */}

    </View>
  );
}

const styles = StyleSheet.create ({
  container: {
    flex: 1,
    flexDirection: 'column',
    justifyContent: 'space-between',
    backgroundColor: GlobalStyles.colors.primary,
  },
  secondary_title: {
    fontSize: 16,
    color: GlobalStyles.colors.dark_grey,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  pageItems: {
    flex: 5,
    padding: GlobalStyles.paddings.medium,
    marginTop: 30,
    flexDirection: 'column',
    justifyContent: 'space-arond',
  },
  costAndDateBox: {
    height: 40,
    borderWidth: 2,
    borderColor: GlobalStyles.colors.secondary,
    borderRadius: 5,
    fontSize: GlobalStyles.fontSizes.large,
    width: '100%',
    justifyContent: 'center',
    marginBottom: 20,
    color: GlobalStyles.colors.secondary,
    backgroundColor:GlobalStyles.colors.white,
  },
  dateText: {
    fontSize: GlobalStyles.fontSizes.large,
    color: GlobalStyles.colors.secondary,
    justifyContent: 'center',
  },
  buttonContainer: {
    flex: 1,
    flexDirection: 'column',
    marginTop: 30,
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
});
