import {StyleSheet, Text, View} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {GlobalStyles} from '../constants/styles';
import PressableButton from '../components/UI/PressableButton';
import {ButtonStyles} from '../constants/buttonStyles';
import IconButton from '../components/UI/IconButton';

export default function Home () {
  const navigation = useNavigation ();

  const spendReportHandler = () => {
    navigation.navigate ('MySpending');
  };

  const walkReportHandler = () => {
    navigation.navigate ('MyWalks');
  };

  const findParkHandler = () => {
    return;
  };

  const findVetHandler = () => {
    return;
  };

  const findGroceryHandler = () => {
    return;
  };

  return (
    <View style={styles.container}>
      <Text>Home</Text>
      <View style={styles.summaryInfo}>
        <PressableButton
          onPressFunction={spendReportHandler}
          children="Spending Report"
          customStyle={ButtonStyles.saveButton}
        />
        <PressableButton
          onPressFunction={walkReportHandler}
          children="Walk Report"
          customStyle={ButtonStyles.saveButton}
        />
      </View>
      <View style={styles.iconContainer}>
        <View style={styles.iconWithLabel}>
          <IconButton
            icon="tree"
            size={60}
            color="#81b8a8"
            onPress={findParkHandler}
          />
          <Text style={styles.iconLabel}>Parks</Text>
        </View>

        <View style={styles.iconWithLabel}>
          <IconButton
            icon="hospital-o"
            size={60}
            color="#81b8a8"
            onPress={findParkHandler}
          />
          <Text style={styles.iconLabel}>Vet</Text>
        </View>

        <View style={styles.iconWithLabel}>
          <IconButton
            icon="shopping-basket"
            size={50}
            color="#81b8a8"
            onPress={findParkHandler}
          />
          <Text style={styles.iconLabel}>Groceries</Text>
        </View>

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
  summaryInfo: {
    flex: 5,
    flexDirection: 'column',
    justifyContent: 'space-evenly',
    marginTop: 30,
    marginLeft: 15,
    marginRight: 10,
  },
  iconContainer: {
    flex: 2,
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 20,
    marginLeft: 15,
    marginRight: 10,
  },
  iconWithLabel :{
    flexDirection: 'column',
    justifyContent: 'space-evenly',
    alignItems: 'center',
  },
  iconLabel:{
    color:GlobalStyles.colors.secondary,
    fontWeight:'bold',
  }
});
