import React from 'react';
import { View, Text, Button, Alert, StyleSheet } from 'react-native';

export default function ExampleEvent({ navigation, route }) {

  const nombre = route.params?.nombre ?? "No recibido";
  const contador = route.params?.contador;

  const mostrarAlert = () => {
    Alert.alert(
      'Datos',
      `Nombre: ${nombre}\nContador: ${contador ?? 'N/A'}`
    );
  };

  return (
    <View style={styles.container}>

      <View style={styles.card}>
        <Text style={styles.title}>Pantalla de Eventos</Text>

        <Text style={styles.text}>Nombre: {nombre}</Text>

        {contador !== undefined && (
          <Text style={styles.text}>Contador: {contador}</Text>
        )}

        <View style={styles.button}>
          <Button title="Mostrar Alert" onPress={mostrarAlert} />
        </View>

        <View style={styles.button}>
          <Button 
            title="Volver a Home" 
            onPress={() => navigation.navigate('Home')} 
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
    elevation: 3
  },

  title: {
    fontSize: 18,
    marginBottom: 20,
    textAlign: 'center',
    fontWeight: 'bold'
  },

  text: {
    fontSize: 16,
    marginBottom: 10,
    textAlign: 'center'
  },

  button: {
    marginVertical: 6
  }
});