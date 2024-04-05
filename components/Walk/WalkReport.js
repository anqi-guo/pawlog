import { StyleSheet, Text, View, Pressable } from "react-native";
import React, { useEffect, useState } from "react";
import { getRecordsFromLastWeek } from "../../firebase-files/firebaseHelper";
import { BarChartComponent } from "../../util/charts";
import { GlobalStyles } from "../../constants/styles";
import { G } from "react-native-svg";

export default function WalkReport() {
  const [distance, setDistance] = useState({
    labels: [],
    datasets: [{ data: [] }],
  });
  const [duration, setDuration] = useState({
    labels: [],
    datasets: [{ data: [] }],
  });
  const [distanceVisible, setDistanceVisible] = useState(true);

  useEffect(() => {
    const fetchRecords = async () => {
      const records = await getRecordsFromLastWeek("walkRecord", "startTime");
      const formattedData = records.map((item) => {
        return {
          startDate: item.startTime.toDate().toISOString().slice(5, 10),
          distance: item.distance,
          duration: item.duration,
        };
      });

      const formattedDistance = groupData(formattedData, "distance");
      const formattedDuration = groupData(formattedData, "duration");

      setDistance(formattedDistance);
      setDuration(formattedDuration);
    };
    fetchRecords();
  }, []);

  function groupData(dataArray, key) {
    const groupedData = { labels: [], datasets: [{ data: [] }] };
    // Get all unique dates
    dataArray.forEach((item) => {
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

  //console.log("distance:", distance);

  return (
    <View>
      <View style={styles.walkButtonContainer}>
        <Pressable
          onPress={() => setDistanceVisible(true)}
          style={[
            {
              backgroundColor: distanceVisible
                ? "white"
                : GlobalStyles.colors.light_grey,
            },
            styles.walkButton,
          ]}
        >
          <Text>Distance</Text>
        </Pressable>
        <Pressable
          onPress={() => setDistanceVisible(false)}
          style={[
            {
              backgroundColor: distanceVisible
                ? GlobalStyles.colors.light_grey
                : "white",
            },
            styles.walkButton,
          ]}
        >
          <Text>Duration</Text>
        </Pressable>
      </View>
      {distanceVisible ? (
        <BarChartComponent data={distance} color={3} />
      ) : (
        <BarChartComponent data={duration} color={4} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  walkButtonContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
  },
  walkButton: {
    flex: 1,
    alignItems: "center",
    paddingVertical: 10,
  },
});
