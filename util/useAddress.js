import { useState, useEffect } from "react";
import * as Location from "expo-location";

const useAddress = (latitude, longitude) => {
  const [address, setAddress] = useState("");

  useEffect(() => {
    (async () => {
      if (!latitude || !longitude) {
        setAddress("");
        return;
      }

      // Ensure you have permission to use location services
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== "granted") {
        console.log("Permission to access location was denied");
        return;
      }

      // Perform reverse geocoding to fetch the address
      let results = await Location.reverseGeocodeAsync({ latitude, longitude });
      if (results.length > 0) {
        let { street, city, region, country } = results[0];
        let readableAddress = `${street ? street + ", " : ""}${
          city ? city + ", " : ""
        }${region ? region + ", " : ""}${country}`;
        setAddress(readableAddress);
      }
    })();
  }, [latitude, longitude]);

  return address;
};

export default useAddress;
