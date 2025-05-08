import React from "react";
import { createStackNavigator } from "@react-navigation/stack";
import Login from "./Login";
import Events from "./Events";
import MyReservations from "./MyReservations"; 
import Details from "./Details"; 

export type RootStackParamList = {
  Login: undefined;
  Events: undefined;
  Details: {
    eventId: string;
    title: string;
    image: string;
    price: string;
    country: string;
    startTime: string;
    endTime: string;
    availableSeats?: number; 
  };
  MyReservations: {
    eventId: string;
  };
};

const Stack = createStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="Login"
        component={Login}
        options={{
          title: "Login",
          headerStyle: {
            backgroundColor: "skyblue", 
            paddingTop: 50,
          },
          headerTitleAlign: "center",
        }}
      />
      <Stack.Screen
        name="Events"
        component={Events}
        options={{
          title: "Events",
          headerStyle: {
            backgroundColor: "skyblue",
            paddingTop: 50, 
          },
          headerTitleAlign: "center",
        }}
      />
      <Stack.Screen
        name="Details"
        component={Details}
        options={{
          title: "Details",
          headerStyle: {
            backgroundColor: "skyblue", 
            paddingTop: 50, 
          },
          headerTitleAlign: "center",
        }}
      />
      <Stack.Screen
        name="MyReservations"
        component={MyReservations}
        options={{
          title: "My Reservations",
          headerStyle: {
            backgroundColor: "skyblue",
            paddingTop: 50, 
          },
          headerTitleAlign: "center",
        }}
      />
    </Stack.Navigator>
  );
}
