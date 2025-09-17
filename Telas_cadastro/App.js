// App.js
import React from "react";
import { StyleSheet, Text, View, Image, TouchableOpacity } from "react-native";
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import HomeScreen from './src/screens/DetailsScreen';
import ProfileScreen from './src/screens/ProfileScreen';

const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      

      <View style={styles.container}>
      <Image
        source={require("./assets/casual_dog.png")}
        style={styles.image}
        resizeMode="contain"
      />

      {/* Texto principal */}
      <Text style={styles.title}>Ótimo dia!</Text>
      <Text style={styles.subtitle}>Como deseja acessar?</Text>

      {/* Botão Google */}
      <TouchableOpacity style={styles.googleButton}>
        <Image
          source={require("./assets/Google.png")}
          style={styles.googleIcon}
        />
        <Text style={styles.googleButtonText}>Como deseja acessar?</Text>
      </TouchableOpacity>

      {/* Botão Outras opções */}
      <TouchableOpacity style={styles.otherButton}>
        <Text style={styles.otherButtonText}>Outras opções</Text>
      </TouchableOpacity>
    </View>
 
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 20,
  },
  image: {
    width: 250,

  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#222",
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 14,
    color: "#666",
    marginBottom: 20,
  },
  googleButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#00A86B",
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    width: "100%",
    justifyContent: "center",
    marginBottom: 10,
    position:'relative',
    top: 30,
  },
  googleIcon: {
    width: 30,
    height: 30,
    marginRight: 10,
    
  },
  googleButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "500",
  },
  otherButton: {
    position:'relative',
    top: 35,
    borderWidth: 1,
    borderColor: "#b6eed3",
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    width: "100%",
    alignItems: "center",
  },
  otherButtonText: {
    color: "#333",
    fontSize: 16,
  },
});
