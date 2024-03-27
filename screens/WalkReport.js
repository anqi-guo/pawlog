import { StyleSheet, Text, View } from "react-native";
import React, { useEffect, useState } from "react";
import { getWalkRecordsFromLastWeek } from "../firebase-files/firebaseHelper";
import { BarChartComponent } from "../components/ChartComponent";

export default function WalkReport() {
  const [distance, setDistance] = useState({ labels: [], datasets: [{ data: [] }] });
  const [duration, setDuration] = useState({ labels: [], datasets: [{ data: [] }] });

  useEffect(() => {
    const fetchWalkRecords = async () => {
      const walkRecords = await getWalkRecordsFromLastWeek();
      const formattedData = walkRecords.map((item) => {
        return {
          startDate: item.startTime.toDate().toISOString().slice(5, 10),
          distance: item.distance,
          duration: item.duration,
        };
      });

      const formattedDistance = groupData(formattedData, "distance")
      const formattedDuration = groupData(formattedData, "duration")
      
      setDistance(formattedDistance);
      setDuration(formattedDuration);
      //console.log("--------------------")
      //console.log(formattedDistance);
      //console.log(groupData(formattedData, "distance"))
    };
    fetchWalkRecords();
  },[]);

  function groupData(dataArray, key) {
    const groupedData = { labels: [], datasets: [{ data: [] }] };
    //console.log(dataArray);
    // Get all unique dates
    dataArray.forEach(item => {
      if (!groupedData.labels.includes(item.startDate)) {
          groupedData.labels.push(item.startDate);
          groupedData.datasets[0].data.push(0); // Initialize data array with 0 for each unique date
      }

      // Find index of startDate in labels array
      const index = groupedData.labels.indexOf(item.startDate);

      // Add data
      groupedData.datasets[0].data[index] += item[key];
    });

    return groupedData;
  }

  //console.log(distance)

  return (
    <View>
      <BarChartComponent 
      data={distance} 
      title="Distance (km)"
      color={3}
      />
      <BarChartComponent 
      data={duration} 
      title="Duration (seconds)"
      color={4}
      />
    </View>
  );
}

const styles = StyleSheet.create({});
