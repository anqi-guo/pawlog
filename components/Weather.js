import { StyleSheet, Text, View } from 'react-native'
import React, { useState, useEffect } from 'react'
import axios from 'axios';
import * as Location from "expo-location"; 
import { weatherApi, weatherApiKey } from "@env";
import { GlobalStyles } from '../constants/styles';

export default function Weather() {
  const [weather, setWeather] = useState(null);

  useEffect(() => {
    getWeather();
  }, []);

  async function getWeather() {
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== "granted") {
        console.log("Permission not granted");
        return;
      }
      
      const location = await Location.getCurrentPositionAsync({});
      
      const apiUrl = `https://api.weatherapi.com/v1/forecast.json?key=${weatherApiKey}&q=${location.coords.latitude},${location.coords.longitude}&aqi=no`;
      
      const response = await axios.get(apiUrl);
      
      setWeather(response.data);
    } catch (error) {
      console.log("Error getting weather", error);
    }
  }

  const weatherEmoji = {
    overcast: "🌥",
    cloudy: "⛅",
    sunny: "🌞",
    partly_cloudy: "🌤",
    rain: "🌧",
    snow: "🌨",
    fog: "🌫",
    clear: "🌝",
    thunderstorms: "🌩",
    tornado: "🌪",
    hurricane: "🌀",
  }

  function getWeatherEmoji(condition) {
    // Convert condition to lowercase and split into words
    const words = condition.toLowerCase().split(' ');

    // Join the words with underscores
    const joinedWords = words.join('_');

    // Check if the condition exists in the map
    if (joinedWords in weatherEmoji) {
      return weatherEmoji[joinedWords]; // Return corresponding emoji
    } else {
      return condition; // Return question mark emoji for unknown conditions
    }
  }

  if (!weather) {
    return (
      <View style={styles.container}>
        <Text>Loading Weather...</Text>
      </View>
    );
  }

  
  return (
    <View style={styles.container}>
      <View style={{flex:1, justifyContent: "center"}}>
        <Text style={styles.cityText}>{weather.location.name}</Text>
        <Text style={styles.tempText}>{weather.current.temp_c}˚</Text>
      </View>
      <View style={{flex:1, alignItems:"flex-end", justifyContent: "center"}}>
        <Text style={styles.weatherIcon}>{getWeatherEmoji(weather.current.condition.text)}</Text>
        <Text style={styles.conditionText}>{weather.current.condition.text}</Text>
        <Text style={styles.forecastText}>H: {weather.forecast.forecastday[0].day.maxtemp_c}˚ L: {weather.forecast.forecastday[0].day.mintemp_c}˚</Text>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: "row",
    padding: 15,
    justifyContent: "space-between",
    backgroundColor: GlobalStyles.colors.secondary,
    margin: 10,
    borderRadius: 10,
  },
  cityText: {
    color:GlobalStyles.colors.white,
    fontWeight:"bold", 
    fontSize:20
  },
  tempText: {
    color: "white",
    fontSize: 50,
    fontWeight: "bold",
  },
  weatherIcon: {
    fontSize: 25,
  },
  conditionText: {
    color: "white",
    fontSize: 15,
    fontWeight: "bold",
  },
  forecastText: {
    marginTop: 5,
    color: "white",
    fontSize: 15,
    fontWeight: "bold",
  },

})