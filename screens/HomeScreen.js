import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

export default function HomeScreen({ navigation }) {
  const nombre = "Antonio Guevara";

  return (
    <View style={styles.container}>

      <View style={styles.card}>
        <Text style={styles.title}>{nombre}</Text>
        <Text style={styles.subtitle}>TI - 5° Cuatrimestre</Text>

        <View style={styles.button}>
          <Button
            title="Ir a ExampleEvent"
            onPress={() => navigation.navigate('ExampleEvent', { nombre })}
          />
        </View>

        <View style={styles.button}>
          <Button
            title="Ir a Counter"
            onPress={() => navigation.navigate('Counter', { nombre })}
          />
        </View>

        <View style={styles.button}>
          <Button
            title="Sobre mí"
            onPress={() => navigation.navigate('AboutMe')}
          />
        </View>
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#f2f2f2',
    justifyContent: 'center', 
    alignItems: 'center' 
  },

  card: {
    width: '90%',
    backgroundColor: '#ffffff',
    padding: 25,
    borderRadius: 10,
    elevation: 3 // sombra en Android
  },

  title: { 
    fontSize: 24, 
    fontWeight: 'bold',
    textAlign: 'center'
  },

  subtitle: { 
    fontSize: 16, 
    marginBottom: 20,
    textAlign: 'center',
    color: '#555'
  },

  button: { 
    marginVertical: 6 
  }
});