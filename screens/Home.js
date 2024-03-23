import {StyleSheet, Text, View} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {GlobalStyles} from '../constants/styles';
import PressableButton from '../components/UI/PressableButton';
import {ButtonStyles} from '../constants/buttonStyles';

export default function Home () {
  const navigation = useNavigation ();

  const spendReportHandler = () => {
    navigation.navigate ('MySpending');
  };

  return (
    <View style={styles.container}>
      <Text>Home</Text>
      <PressableButton
        onPressFunction={spendReportHandler}
        children="spending report"
        customStyle={ButtonStyles.saveButton}
      />
    </View>
  );
}

const styles = StyleSheet.create ({
  container: {
    flex: 1,
    backgroundColor: GlobalStyles.colors.white,
    justifyContent: 'center',
  },
});
