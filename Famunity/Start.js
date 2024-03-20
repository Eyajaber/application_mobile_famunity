import React, { useEffect } from "react";
import { View, Text, Image, TouchableOpacity } from "react-native";
import { useNavigation } from "@react-navigation/native";

const Start = ({ navigation }) => {
  /*  const navigation = useNavigation();

  useEffect(() => {
    // Simulating initState logic
    console.log("Init state logic");
  }, []);

  const handleGetStarted = () => {
    console.log("Get Started button pressed");
    // Navigation logic to navigate to the next screen
    navigation.navigate("YourNextScreen");
  };

  const handleSignIn = () => {
    console.log("Sign In button pressed");
    // Navigation logic to navigate to the Sign In screen
    navigation.navigate("SignIn");
  };*/

  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#fff",
      }}
    >
      <Image
        source={require("./assets/logo2.jpg")}
        style={{ width: 242, height: 224, borderRadius: 8 }}
      />
      <Text
        style={{
          fontFamily: "Noto Serif",
          color: "black",
          fontWeight: "normal",
          fontSize: 40,
          marginTop: 16,
        }}
      >
        Famunify
      </Text>
      <Image
        source={require("./assets/njoum.png")}
        style={{ width: 316, height: 238, borderRadius: 8, marginTop: 16 }}
      />
      <TouchableOpacity
        style={{
          backgroundColor: "#FF1744",
          width: 150,
          height: 39,
          borderRadius: 25,
          marginTop: 16,
          justifyContent: "center",
          alignItems: "center",
        }}
        onPress={() => navigation.navigate("Signup")}
      >
        <Text style={{ color: "#ffffff", fontWeight: "bold" }}>
          Get Started
        </Text>
      </TouchableOpacity>

      <Text style={{ color: "black", marginTop: 24 }}>Already a member? </Text>
      <TouchableOpacity onPress={() => navigation.navigate("Login")}>
        <Text style={{ textDecorationLine: "underline" }}> Sign In</Text>
      </TouchableOpacity>
    </View>
  );
};

export default Start;
