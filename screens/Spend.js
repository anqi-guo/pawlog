import {StyleSheet, Text, View} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {useContext} from 'react';
import ItemsOutPut from '../components/Items/ItemsOutPut';
import IconButton from '../components/UI/IconButton';
import Button from '../components/UI/Button';
import {ItemsContext} from '../store/items-contex';
import {ButtonStyles} from '../constants/buttonStyles';
import {GlobalStyles} from '../constants/styles';
import TitleBar from '../components/Reuseable/TitleBar';

export default function Spend () {
  const navigation = useNavigation ();
  const costsCtx = useContext (ItemsContext);

  function pressHandler () {
    navigation.navigate ('AddItem');
  }

  return (
    <View style={styles.container}>
      <TitleBar titleName={"All Spendings"}/>
      <View style={styles.spendItems}>
         <ItemsOutPut costs={costsCtx.items} costsPeriod="Total" /> 
      </View>
      {/* <IconButton icon="add" size={50} color="black" onPress={pressHandler} /> */}
      <View style={styles.buttonContainer}>
        <View style={styles.buttonBox}>
          <Button
            customStyle={ButtonStyles.cancelButton}
            onPressFunction={pressHandler}
            children={'Delete All'}
          />

          <Button
            customStyle={ButtonStyles.saveButton}
            onPressFunction={pressHandler}
            children={'Add Spend'}
          />
        </View>
        <Text style={styles.warning}>
          Warning: "Delete All" will delete all your spending record.{' '}
        </Text>

      </View>

    </View>
  );
}

const styles = StyleSheet.create ({
  container: {
    flex: 1,
    backgroundColor: GlobalStyles.colors.primary,
    justifyContent: 'space-between',
  },
  spendItems: {
    flex: 6,
    padding: GlobalStyles.paddings.medium,
    marginTop: 30,
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'space-arond',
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
  warning: {
    paddingTop: GlobalStyles.paddings.normal,
    fontSize: GlobalStyles.fontSizes.small,
    textAlign: 'center',
    flex: 1,
  },
});
