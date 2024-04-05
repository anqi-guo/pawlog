import { StyleSheet, Text, View } from 'react-native'
import React, { useState, useEffect } from 'react'
import axios from 'axios';
import * as Location from "expo-location"; 
import { weatherApi, weatherApiKey } from "@env";

export default function Weather() {
  const [weather, setWeather] = useState(null);

  useEffect(() => {
    getWeather();
  }, []);

  console.log(weather);

  async function getWeather() {
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== "granted") {
        console.log("Permission not granted");
        return;
      }
      
      const location = await Location.getCurrentPositionAsync({});
      
      const apiUrl = `${weatherApi}/v1/current.json?key=${weatherApiKey}&q=${location.coords.latitude},${location.coords.longitude}&aqi=no`;
      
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
    moon: "🌝",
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
      <View>
        <Text>Loading Weather...</Text>
      </View>
    );
  }

  
  return (
    <View>
      <Text>City: {weather.location.name}</Text>
      <Text>Condition: {getWeatherEmoji(weather.current.condition.text)}</Text>
      <Text>Current Temperature: {weather.current.temp_c}</Text>
      <Text>Feels Like: {weather.current.feelslike_c}</Text>
      <Text>Wind: {weather.current.wind_kph}</Text>
    </View>
  )
}

const styles = StyleSheet.create({})