import {StyleSheet, Text, View} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {useContext} from 'react';
import ItemList from '../components/Items/ItemsList';
import Button from '../components/UI/Button';
import {ItemsContext} from '../store/items-contex';
import {ButtonStyles} from '../constants/buttonStyles';
import {GlobalStyles} from '../constants/styles';
import {FontAwesome} from '@expo/vector-icons';
import {TouchableOpacity} from 'react-native-gesture-handler';

export default function Spend () {
  const navigation = useNavigation ();

  function pressHandler () {
    navigation.navigate ('AddItem');
  }

  return (
    <View style={styles.container}>
      {/* <TitleBar titleName={"All Spendings"}/> */}
      <View style={styles.spendItems}>
        <ItemList />
      </View>
      {/* <IconButton icon="add" size={50} color="black" onPress={pressHandler} /> */}
      <View style={styles.buttonContainer}>
{/*         <TouchableOpacity style={styles.buttonBox} onPress={pressHandler}>
          <FontAwesome
            name="plus"
            color={GlobalStyles.colors.white}
            size={20}
          />
        </TouchableOpacity> */}

        <Button
            customStyle={ButtonStyles.saveButton}
            onPressFunction={pressHandler}
            children={'Add Spend'}
          /> 

      </View>

    </View>
  );
}

const styles = StyleSheet.create ({
  container: {
    flex: 1,
    backgroundColor: GlobalStyles.colors.white,
    justifyContent: 'space-between',
  },
  spendItems: {
    flex: 1,
    padding: GlobalStyles.paddings.medium,
    marginTop: 30,
  },
  buttonContainer: {
    flexDirection: 'column',
  },
  buttonBox: {
    width: 50,
    height: 50,
    borderRadius: 50,
    backgroundColor: GlobalStyles.colors.secondary,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    right: 50,
    bottom: 50,
  },
  warning: {
    paddingTop: GlobalStyles.paddings.normal,
    fontSize: GlobalStyles.fontSizes.small,
    textAlign: 'center',
    flex: 1,
  },
});
