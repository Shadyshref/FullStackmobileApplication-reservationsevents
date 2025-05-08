import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, Image, ActivityIndicator, StyleSheet, Button } from 'react-native';
import axios from 'axios';
import { useAuth } from '@/context/UserToken';
type Reservation = {
  id: string; 
  event: {
    title: string;
    image: string;
    country: string;
    startTime: string;
    endTime: string;
  };
};


const MyReservations = () => {
  const { token } = useAuth();
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [loading, setLoading] = useState(true);

  const url = "http://192.168.1.42:5000";

  useEffect(() => {
    const fetchReservations = async () => {
      try {
        const response = await axios.get(`${url}/api/reservations/Myreservations`, {
          headers: { token },
        });

        setReservations(response.data.reservations || []);
      } catch (error) {
        console.error("Error fetching reservations", error);
      } finally {
        setLoading(false);
      }
    };

    if (token) {
      fetchReservations();
    }
  }, [token]);

  if (loading) {
    return <ActivityIndicator size="large" color="#007bff" style={{ marginTop: 20 }} />;
  }

  if (reservations.length === 0) {
    return <Text style={styles.message}>You have no registered events.</Text>;
  }

  return (
    <FlatList
      data={reservations}
      keyExtractor={(item) => item.id}
      contentContainerStyle={{ padding: 16 }}
      renderItem={({ item }) => (
        <View style={styles.card}>
          <Image
            source={{ uri: `${url}/uploads/${item.event.image}` }}
            style={styles.image}
          />
          <Text style={styles.title}>{item.event.title}</Text>
          <Text style={styles.text}>Country: {item.event.country}</Text>
          <Text style={styles.text}>From: {item.event.startTime}</Text>
          <Text style={styles.text}>To: {item.event.endTime}</Text>
          <Button
            title="Cancel Reservation"
            onPress={async () => {
              try {
                await axios.delete(`${url}/api/reservations/CancelMyreservations/${item.id}`, {
                  headers: { token },
                });
                setReservations((prev) => prev.filter((reservation) => reservation.id !== item.id));
              } catch (error) {
                console.error("Error canceling reservation", error);
              }
            }}
          />
        </View>
      )}
    />
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  image: {
    width: '100%',
    height: 150,
    borderRadius: 10,
    marginBottom: 8,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  text: {
    fontSize: 14,
    marginBottom: 2,
  },
  message: {
    textAlign: 'center',
    marginTop: 50,
    fontSize: 16,
    color: 'gray',
  },
});

export default MyReservations;
