import { AuthProvider } from "@/context/UserToken";
import { Stack } from "expo-router";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import Toast from "react-native-toast-message"; 

export default function RootLayout() {
  return (
    <AuthProvider>
      <SafeAreaProvider>
        <SafeAreaView style={{ flex: 1 }}>
          <Stack>
            <Stack.Screen name="index" options={{ title: "" }} />
          </Stack>
          <Toast /> 
        </SafeAreaView>
      </SafeAreaProvider>
    </AuthProvider>
  );
}
