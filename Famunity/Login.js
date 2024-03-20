import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  StyleSheet,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import { Ionicons } from "@expo/vector-icons";
import axios from "axios"; // Import axios

const Login = () => {
  const navigation = useNavigation();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [error, setError] = useState("");

  const handleSignIn = async () => {
    try {
      const response = await axios.post("http://localhost:5000/user/login", {
        email: email,
        password: password,
      });
      console.log("User logged in successfully:", response.data);
      navigation.navigate("Start");
    } catch (error) {
      console.error("Error logging in:", error);
      setError(error.response.data.message);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Sign In</Text>
      <Text style={{ marginBottom: 5 }}>Email</Text>
      <TextInput
        value={email}
        onChangeText={(text) => setEmail(text)}
        placeholder="Enter your email"
        style={styles.input}
        keyboardType="email-address"
      />
      <Text style={{ marginBottom: 5 }}>Password</Text>
      <View style={styles.passwordInputContainer}>
        <TextInput
          value={password}
          onChangeText={(text) => setPassword(text)}
          placeholder="Enter your password"
          style={styles.passwordInput}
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

      <TouchableOpacity style={styles.signInButton} onPress={handleSignIn}>
        <Text style={styles.signInButtonText}>Sign In</Text>
      </TouchableOpacity>

      {error ? ( // Conditionally render error message
        <Text style={{ color: "red", marginBottom: 10 }}>{error}</Text>
      ) : null}

      <TouchableOpacity
        style={styles.forgotPasswordButton}
        onPress={() => navigation.navigate("Forgot")}
      >
        <Text style={styles.forgotPasswordText}>
          I don't remember my password
        </Text>
      </TouchableOpacity>
      <View style={{ justifyContent: "center", alignItems: "center" }}>
        <Image
          source={require("./assets/logo2.jpg")}
          style={styles.logo}
          resizeMode="contain"
        />
      </View>
      <Text style={{ fontWeight: "bold", marginBottom: 10 }}>
        Don't have an account yet?
      </Text>
      <TouchableOpacity
        style={styles.signInButton}
        onPress={() => navigation.navigate("Signup")}
      >
        <Text style={styles.signInButtonText}>Sign Up</Text>
      </TouchableOpacity>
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
    marginTop: 70,
    fontSize: 30,
    fontWeight: "bold",
    marginBottom: 30,
  },
  input: {
    width: "auto",
    height: 40,
    borderColor: "#cccccc",
    borderWidth: 1,
    borderRadius: 5,
    paddingHorizontal: 10,
    marginBottom: 30,
  },
  passwordInputContainer: {
    flexDirection: "row",
    alignItems: "center",
    width: "100%",
    height: 40,
    borderColor: "#cccccc",
    borderWidth: 1,
    borderRadius: 5,
    paddingHorizontal: 10,
    marginBottom: 30,
  },
  passwordInput: {
    flex: 1,
  },
  passwordVisibilityIcon: {
    padding: 10,
  },
  signInButton: {
    backgroundColor: "#FF1744",
    width: "auto",
    height: 40,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 15,
    marginBottom: 10,
  },
  signInButtonText: {
    color: "#ffffff",
    fontWeight: "bold",
    fontSize: 15,
  },
  forgotPasswordButton: {
    fontWeight: "bold",
  },
  forgotPasswordText: {
    color: "blue",
    fontWeight: "bold",
  },
  logo: {
    width: 200,
    height: 200,
    marginTop: 40,
    marginBottom: 50,
  },
});

export default Login;
