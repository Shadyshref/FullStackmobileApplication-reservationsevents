import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  Image,
  Button,
  Alert,
  StyleSheet,
  TouchableOpacity,
} from "react-native";
import axios from "axios";
import { RouteProp, useRoute, useNavigation } from "@react-navigation/native";
import { StackNavigationProp } from "@react-navigation/stack";
import { RootStackParamList } from "../app/index"; 
import { useAuth } from "@/context/UserToken";

type EventDetailsRouteProp = RouteProp<RootStackParamList, "Details">;
type NavigationProp = StackNavigationProp<RootStackParamList>;

const EventDetails = () => {
  const { token } = useAuth();
  const route = useRoute<EventDetailsRouteProp>();
  const navigation = useNavigation<NavigationProp>();

  const { eventId, title, image, price, country, startTime, endTime } = route.params || {};

  const [isLoading, setIsLoading] = useState(false);
  const [seatsAvailable, setSeatsAvailable] = useState<number | null>(null);

  const url = "http://192.168.1.42:5000"; 

  useEffect(() => {
    if (!eventId) {
      Alert.alert("Error", "Event ID is missing.");
      return;
    }

    const fetchEventDetails = async () => {
      try {
        const response = await axios.get(`${url}/api/events/${eventId}`);
        const data = response.data;
        if (data?.availableSeats !== undefined) {
          setSeatsAvailable(data.availableSeats);
        }
      } catch (error) {
        Alert.alert("Error", "Could not fetch event details");
      }
    };

    fetchEventDetails();
  }, [eventId]);

  const handleRegister = async () => {
    if (!token) {
      Alert.alert("Authentication Required", "You need to be logged in.");
      return;
    }

    if (seatsAvailable !== null && seatsAvailable <= 0) {
      Alert.alert("No Seats Available", "This event is fully booked.");
      return;
    }

    try {
      setIsLoading(true);
      const response = await axios.post(
        `${url}/api/reservations/registerEvent`,
        { eventId, userId: token },
        { headers: { token } }
      );

      if (response.status === 201) {
        Alert.alert("Success", "You have successfully registered.");
        if (seatsAvailable !== null) {
          setSeatsAvailable(seatsAvailable - 1);
        }
      } else {
        Alert.alert("Notice", response.data.message || "Something went wrong.");
      }
    } catch (error: any) {
      Alert.alert("Failed", error.response?.data?.error || "Something went wrong.");
    } finally {
      setIsLoading(false);
    }
  };

  if (!eventId) {
    return <View><Text>Error: Event ID is missing!</Text></View>; 
  }

  return (
    <View style={styles.container}>
      <Image source={{ uri: `${url}/uploads/${image}` }} style={styles.image} />
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.info}>Price: ${price}</Text>
      <Text style={styles.info}>Country: {country}</Text>
      <Text style={styles.info}>From: {startTime}</Text>
      <Text style={styles.info}>To: {endTime}</Text>
      <Text style={styles.seatsInfo}>
        Seats Available: {seatsAvailable !== null ? seatsAvailable : "Loading..."}
      </Text>

      <Button
        title={isLoading ? "Registering..." : `Register for $${price}`}
        onPress={handleRegister}
        disabled={isLoading}
      />

      <TouchableOpacity
        style={customStyles.customButton}
        onPress={() => navigation.navigate("MyReservations", { eventId })}
      >
        <Text style={customStyles.buttonText}>Go To Reservations</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
  },
  image: {
    width: "100%",
    height: 200,
    borderRadius: 10,
    marginBottom: 16,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 8,
  },
  info: {
    fontSize: 16,
    marginBottom: 4,
  },
  seatsInfo: {
    fontSize: 16,
    fontWeight: "bold",
    color: "green",
    marginTop: 10,
  },
});

const customStyles = StyleSheet.create({
  customButton: {
    backgroundColor: "#007bff",
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 5,
    marginTop: 15,
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
});

export default EventDetails;
