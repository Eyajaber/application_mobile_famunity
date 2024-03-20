import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  StyleSheet,
  StatusBar,
  Alert,
} from "react-native";
import axios from "axios";
import { useNavigation } from "@react-navigation/native";
import { Ionicons } from "@expo/vector-icons";

const Signup = () => {
  const navigation = useNavigation();
  const [form, setForm] = useState({
    nom: "",
    email: "",
    password: "",
  });
  const [error, setError] = useState("");
  const [passwordVisible, setPasswordVisible] = useState(false);

  const createAlert = () =>
    Alert.alert("ERROR", error, [
      { text: "OK", onPress: () => console.log("OK Pressed") },
    ]);

  const handleCreateAccount = async () => {
    try {
      const response = await axios.post("http://localhost:5000/user/signup", {
        nom: form.nom,
        email: form.email,
        password: form.password,
      });

      navigation.navigate("Start");
    } catch (error) {
      console.error("Error registering user:", error);
      setError(error.response.data.message);
      createAlert();
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar />
      <Text style={styles.title}>Create an account</Text>
      <Text style={{ marginBottom: 5 }}>Full Name</Text>
      <TextInput
        value={form.nom}
        onChangeText={(text) => setForm({ ...form, nom: text })}
        placeholder="Enter your full name"
        style={styles.input}
      />
      <Text style={{ marginBottom: 5 }}>Email</Text>
      <TextInput
        value={form.email}
        onChangeText={(text) => setForm({ ...form, email: text })}
        placeholder="Enter your email"
        style={styles.input}
        keyboardType="email-address"
        autoCapitalize="none"
      />
      <View>
        <Text style={{ marginBottom: 5 }}>Password</Text>
        <TextInput
          value={form.password}
          onChangeText={(text) => setForm({ ...form, password: text })}
          placeholder="Enter your password"
          style={styles.input}
          secureTextEntry={!passwordVisible}
        />
        <TouchableOpacity
          style={styles.passwordVisibilityIcon}
          onPress={() => setPasswordVisible(!passwordVisible)}
        >
          <Ionicons
            name={passwordVisible ? "eye-off-outline" : "eye-outline"}
            size={24}
            color="gray"
          />
        </TouchableOpacity>
      </View>
      <TouchableOpacity style={styles.button} onPress={handleCreateAccount}>
        <Text style={styles.buttonText}>Create Account</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={() => navigation.navigate("Login")}>
        <Text style={{ color: "black", textDecorationLine: "underline" }}>
          Already a member? Sign In,
        </Text>
      </TouchableOpacity>
      <View style={{ justifyContent: "center", alignItems: "center" }}>
        <Image
          source={require("./assets/logo2.jpg")}
          style={styles.logo}
          resizeMode="contain"
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
    backgroundColor: "#fff",
  },
  title: {
    marginTop: 60,
    fontSize: 30,
    fontWeight: "bold",
    marginBottom: 30,
  },
  passwordVisibilityIcon: {
    padding: 10,
  },
  passwordInput: {
    flex: 1,
  },
  input: {
    width: "auto",
    height: 50,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    paddingHorizontal: 10,
    marginBottom: 30,
  },
  button: {
    width: "auto",
    height: 50,
    backgroundColor: "#FF1744",
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 15,
    marginBottom: 15,
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
  termsLink: {
    marginBottom: 15,
  },
  logo: {
    marginTop: 10,
    width: 200,
    height: 200,
  },
});

export default Signup;
