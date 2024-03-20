import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
  Image,
} from "react-native";
import { useNavigation } from "@react-navigation/native";

const Forgot = () => {
  const [email, setEmail] = useState("");
  const navigation = useNavigation();

  const handleResetPassword = () => {
    // Add logic here to send reset password email
    if (email.trim() === "") {
      Alert.alert("Error", "Please enter your email address");
    } else {
      // Call your API or service to send reset password email
      Alert.alert("Success", "Password reset email sent successfully");
      // Navigate to another screen, such as Login screen
      navigation.navigate("Login");
    }
  };

  return (
    <View style={{ flex: 1, paddingHorizontal: 20, backgroundColor: "#fff" }}>
      <Text
        style={{
          marginTop: 60,
          fontSize: 30,
          fontWeight: "bold",
          marginBottom: 30,
        }}
      >
        Forgot Password
      </Text>
      <Text style={{ marginBottom: 15, fontSize: 15 }}>
        We'll send you an email to reset your password.
      </Text>
      <TextInput
        placeholder="Enter your email"
        value={email}
        onChangeText={setEmail}
        style={{
          borderWidth: 1,
          borderColor: "#ccc",
          borderRadius: 8,
          padding: 12,
          marginBottom: 30,
        }}
      />
      <TouchableOpacity
        onPress={handleResetPassword}
        style={{
          width: "auto",
          height: 50,
          backgroundColor: "#FF1744",
          justifyContent: "center",
          alignItems: "center",
          borderRadius: 15,
          marginBottom: 15,
        }}
      >
        <Text style={{ color: "#fff", fontSize: 16 }}>Reset Password</Text>
      </TouchableOpacity>
      <View style={{ justifyContent: "center", alignItems: "center" }}>
        <Image
          source={require("./assets/logo2.jpg")}
          style={{ marginTop: 10, width: 200, height: 200 }}
          resizeMode="contain"
        />
      </View>
    </View>
  );
};

export default Forgot;
