import React, { useState } from "react";
import {
  Text,
  TouchableOpacity,
  TextInput,
  View,
  Alert,
  StyleSheet,
  KeyboardAvoidingView,
  TouchableWithoutFeedback,
  Keyboard,
} from "react-native";
import axios from "axios";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useAuth } from "../context/UserToken";
import { useNavigation } from "@react-navigation/native";
import { StackNavigationProp } from "@react-navigation/stack";

type RootStackParamList = {
  Login: undefined;
  Events: undefined;
};

type LoginScreenNavigationProp = StackNavigationProp<RootStackParamList, 'Login'>;

export default function Login() {
  const [cuurState, setCurrState] = useState("Login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isChecked, setIsChecked] = useState(false);
  const [showPassword, setShowPassword] = useState(true);
  const { token, setToken } = useAuth();

  const navigation = useNavigation<LoginScreenNavigationProp>(); 
  const url = "http://192.168.1.42:5000";

  const handleSubmit = async (e: any) => {
    e.preventDefault();

    let newUrl = cuurState === "Login" 
      ? `${url}/api/user/login` 
      : `${url}/api/user/register`;

    if (!email.trim() || !password.trim()) {
      Alert.alert("Error", "Email and Password are required.");
      return;
    }

    if (cuurState === "Sign Up" && !name.trim()) {
      Alert.alert("Error", "Name is required.");
      return;
    }

    try {
      const res = await axios.post(newUrl, { name, email, password });

      if (res.data.success) {
        if (cuurState === "Sign Up") {
          Alert.alert("Account created!", "Please login.");
          setCurrState("Login");
          setName("");
          setEmail("");
          setPassword("");
        } else {
          setToken(res.data.token);
          await AsyncStorage.setItem("token", res.data.token);
          Alert.alert("Logged in!", "Welcome back.");
          navigation.navigate("Events");
        }
      } else {
        Alert.alert("Error", res.data.message || "Something went wrong.");
      }
    } catch (error: any) {
      console.error("Login/SignUp Error:", error);
      if (error.response) {
        Alert.alert("Error", error.response.data.message || "Request failed.");
      } else {
        Alert.alert("Error", "Network error or server is down.");
      }
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior="height"
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <View style={styles.inner}>
          <Text style={styles.title}>
            {cuurState === "Login" ? "Sign In" : "Sign Up"}
          </Text>

          {cuurState === "Sign Up" && (
            <TextInput
              style={styles.input}
              value={name}
              onChangeText={setName}
              placeholder="Your name"
            />
          )}

          <TextInput
            maxLength={25}
            placeholder="Enter your email"
            value={email}
            onChangeText={setEmail}
            style={styles.input}
          />

          <View style={styles.passwordContainer}>
            <TextInput
              value={password}
              onChangeText={setPassword}
              placeholder="Password"
              secureTextEntry={showPassword}
              style={[styles.input, { paddingRight: 60, alignItems: "center" }]}
            />
            <TouchableOpacity
              onPress={() => setShowPassword(!showPassword)}
              style={styles.toggleInput}
            >
              <Text
                style={{ color: "skyblue", textAlign: "center", width: "100%" }}
              >
                {showPassword ? "Show" : "Hide"}
              </Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity onPress={handleSubmit} style={styles.button}>
            <Text style={styles.buttonText}>
              {cuurState === "Login" ? "Login" : "Create Account"}
            </Text>
          </TouchableOpacity>

          <View style={styles.checkContainer}>
            <TouchableOpacity
              onPress={() => setIsChecked(!isChecked)}
              style={styles.checkBox}
            >
              {isChecked && <Text style={styles.checkMark}>✓</Text>}
            </TouchableOpacity>
            <Text style={styles.checkText}>
              By continuing, I agree to the terms of use & privacy policy.
            </Text>
          </View>

          <Text style={styles.switchText}>
            {cuurState === "Login"
              ? "Create a new account? "
              : "Already have an account? "}
            <Text
              style={styles.link}
              onPress={() =>
                setCurrState(cuurState === "Login" ? "Sign Up" : "Login")
              }
            >
              {cuurState === "Login" ? "Click Here" : "Login here"}
            </Text>
          </Text>
        </View>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
    backgroundColor: "#fff",
  },
  inner: {
    width: "100%",
    alignItems: "center",
  },
  toggleInput: {
    position: "absolute",
    right: 11,
    top: 25,
    justifyContent: "center",
    alignItems: "center",
    width: 60,
    height: 30,
  },
  title: {
    fontSize: 24,
    color: "skyblue",
    fontWeight: "bold",
    marginBottom: 20,
  },
  input: {
    marginTop: 15,
    width: "100%",
    height: 50,
    borderColor: "skyblue",
    borderWidth: 1,
    paddingHorizontal: 10,
    borderRadius: 10,
    fontSize: 16,
  },
  passwordContainer: {
    width: "100%",
    marginTop: 15,
    position: "relative",
  },
  button: {
    backgroundColor: "skyblue",
    width: "100%",
    marginTop: 25,
    borderRadius: 10,
    height: 55,
    justifyContent: "center",
  },
  buttonText: {
    color: "white",
    textAlign: "center",
    fontSize: 18,
  },
  checkContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 20,
    flexWrap: "wrap",
  },
  checkBox: {
    height: 24,
    width: 24,
    borderWidth: 2,
    borderColor: "#000",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 10,
    borderRadius: 4,
  },
  checkMark: {
    fontSize: 14,
    color: "black",
  },
  checkText: {
    flexShrink: 1,
    color: "#333",
  },
  switchText: {
    marginTop: 20,
    fontSize: 14,
    color: "#333",
  },
  link: {
    color: "skyblue",
    fontWeight: "bold",
  },
});
``
