import React, { useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";

export default function Counter({ route, navigation }) {

  const nombre = route.params?.nombre ?? "No recibido";

  const [count, setCount] = useState(0);

  return (
    <View style={styles.container}>
      
      <Text style={styles.title}>Pantalla Counter</Text>
      <Text style={styles.subtitle}>Nombre: {nombre}</Text>

      <Text style={styles.counter}>{count}</Text>

      <View style={styles.buttons}>
        <TouchableOpacity 
          style={styles.button} 
          onPress={() => setCount(count + 1)}
        >
          <Text style={styles.buttonText}>+1</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.button} 
          onPress={() => setCount(count - 1)}
        >
          <Text style={styles.buttonText}>-1</Text>
        </TouchableOpacity>
      </View>

      {}
      <TouchableOpacity 
        style={styles.sendButton}
        onPress={() => navigation.navigate("ExampleEvent", { 
          contador: count,
          nombre: nombre   
        })}
      >
        <Text style={styles.buttonText}>Enviar a ExampleEvent</Text>
      </TouchableOpacity>

      <TouchableOpacity 
        style={styles.homeButton}
        onPress={() => navigation.navigate("Home")}
      >
        <Text style={styles.buttonText}>Volver a Home</Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
  },
  subtitle: {
    fontSize: 18,
    marginBottom: 20,
  },
  counter: {
    fontSize: 50,
    marginVertical: 20,
  },
  buttons: {
    flexDirection: "row",
    marginBottom: 20,
  },
  button: {
    backgroundColor: "#3498db",
    padding: 15,
    marginHorizontal: 10,
    borderRadius: 10,
  },
  sendButton: {
    backgroundColor: "#9b59b6",
    padding: 15,
    borderRadius: 10,
    marginBottom: 10
  },
  homeButton: {
    backgroundColor: "#e74c3c",
    padding: 15,
    borderRadius: 10,
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
  },
});