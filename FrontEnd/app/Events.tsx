import React, { useEffect, useState } from 'react';
import { View, Text, Image, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import axios from 'axios';
import Toast from 'react-native-toast-message';
import { useAuth } from '@/context/UserToken';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack'; 
import { RootStackParamList } from './index'; 

type DetailsScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Details'>; 

const Events = () => {
  const navigation = useNavigation<DetailsScreenNavigationProp>(); 
  const { token } = useAuth(); 

  type EventType = {
    id: string;
    name: string;
    title: string;
    price: number;
    image: string;
    country: string;
    startTime: string;
    endTime: string;
  };

  const [list, setList] = useState<EventType[]>([]);
  const url = "http://192.168.1.42:5000";

  const listOfEvents = async () => {
    try {
      const headers = token ? { Authorization: `Bearer ${token}` } : {};
      console.log(headers);

      const response = await axios.get(`${url}/api/events/list`, { headers });
      setList(response.data.data);
    } catch (error) {
      Toast.show({
        type: 'error',
        text1: 'An error occurred',
        text2: 'Please try again',
      });
    }
  };

  useEffect(() => {
    listOfEvents();
  }, [token]);

  const handlePress = (item: EventType) => {
    console.log("Navigating to details with event ID:", item.id);
    navigation.navigate('Details', {
      eventId: item.id,
      title: item.title,
      image: item.image,
      price: item.price.toString(),
      country: item.country,
      startTime: item.startTime,
      endTime: item.endTime,
    });
    console.log("Pressed:", item.title);
  };

  return (
    <View style={{ padding: 16 }}>
      <FlatList
        data={list}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() => handlePress(item)}
          >
            <Image
              source={{ uri: `${url}/uploads/${item.image}` }}
              style={styles.image}
            />
            <View style={styles.details}>
              <Text style={styles.title}>{item.title}</Text>
              <Text style={styles.info}>Price: ${item.price}</Text>
              <Text style={styles.info}>Location: {item.country}</Text>
              <Text style={styles.info}>From: {item.startTime}</Text>
              <Text style={styles.info}>To: {item.endTime}</Text>
            </View>
          </TouchableOpacity>
        )}
      />
      <Toast />
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    backgroundColor: "#f0f0f0",
    marginBottom: 12,
    borderRadius: 10,
    padding: 10,
    alignItems: "center",
    elevation: 2,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 5,
  },
  image: {
    width: 80,
    height: 80,
    borderRadius: 8,
    marginRight: 12,
  },
  details: {
    flex: 1,
  },
  title: {
    fontWeight: "bold",
    marginBottom: 4,
    fontSize: 16,
  },
  info: {
    fontSize: 14,
    color: "#444",
  },
});

export default Events;
