import {StyleSheet, Text, View} from 'react-native';
import React, {useContext} from 'react';
import moment from 'moment';
import ItemsOutPut from '../components/Items/ItemsOutPut';
import {getDateMinusDays} from '../util/date';
import {PieChartComponent} from '../components/ChartComponent';
import {GlobalStyles} from '../constants/styles';
import {getFirestore, collection, getDocs} from 'firebase/firestore';
import {useState, useEffect} from 'react';

const db = getFirestore ();
const spendRecordCollectionRef = collection (db, 'spendRecord');

export default function MySpending({route}) {
  console.log ('spending record = ', route.params);
  const sevenDaySpend = route.params.spendTotal;
  console.log ('sevenDaySpend', route.params.spendTotal);

  //return data in pie chart
  return (
    <View style={styles.container}>

      <View style={styles.textContainer}>
        <Text style={styles.title}>Spending In Past 7 Days </Text>
        <Text style={styles.totalSpendTitle}>Total: ${sevenDaySpend}</Text>
      </View>

      <View style={styles.chartContainer}>
      <PieChartComponent oldData={route.params.weeklySpendRecords || []} />
      </View>

    </View>
  );
}

const styles = StyleSheet.create ({
  container: {
    flex: 1,
    backgroundColor: GlobalStyles.colors.white,
  },
  textContainer:{
    flex: 2,
    justifyContent: 'space-evenly'
  },
  chartContainer:{
    flex: 3,
  },
  title: {
    fontSize: GlobalStyles.fontSizes.super,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 10,
    marginTop: 30,
  },
  totalSpendTitle: {
    fontSize: GlobalStyles.fontSizes.extra_large,
    fontWeight: 'bold',
    textAlign: 'center',
    color: GlobalStyles.colors.dark_grey,
  },
});
