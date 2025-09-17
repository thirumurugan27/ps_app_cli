import React from "react";
import { View, Text, StyleSheet, Pressable } from "react-native";
import { navigate } from "../navigation/navigationService";

function HomePage() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Hello World</Text>
      <Pressable style={styles.button} onPress={() => navigate('Home2')}>
        <Text style={styles.buttonText}>Go to DC Home</Text>
      </Pressable>
      <Pressable style={styles.button} onPress={() => navigate('MyCourses')}>
        <Text style={styles.buttonText}>Go to PS Home</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1, 
    justifyContent: "center", 
    alignItems: "center",
    backgroundColor: "#fff"
  },
  text: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#333"
  },
  button: {
    marginTop: 20,
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 5,
    backgroundColor: "#007bff"
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    textAlign: "center"
  }

});

export default HomePage;
