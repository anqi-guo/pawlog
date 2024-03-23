import {StyleSheet, Text, View} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import ItemList from '../components/Items/ItemsList';
import IconButton from '../components/UI/IconButton';
import {GlobalStyles} from '../constants/styles';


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

      <View style={styles.buttonContainer}>
        <IconButton
        icon="plus-circle" size={60} color="#81b8a8" onPress={pressHandler}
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
    flex: 3,
    padding: GlobalStyles.paddings.medium,
    marginTop: 30,
  },
  buttonContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 50,
  },
  warning: {
    paddingTop: GlobalStyles.paddings.normal,
    fontSize: GlobalStyles.fontSizes.small,
    textAlign: 'center',
    flex: 1,
  },
});
