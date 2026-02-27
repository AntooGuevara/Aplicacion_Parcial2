import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

export default function AboutMeScreen({ navigation }) {
  return (
    <View style={styles.container}>

      <View style={styles.card}>
        <Text style={styles.title}>Sobre mí</Text>

        <Text style={styles.text}>
          Soy un estudiante de la carrera de TI que lleva 6 años viendo JavaScript y aún no le entiende
        </Text>

        <View style={styles.button}>
          <Button 
            title="Comidas favoritas" 
            onPress={() => navigation.navigate('FoodFav')} 
          />
        </View>

        <View style={styles.button}>
          <Button 
            title="Películas favoritas" 
            onPress={() => navigation.navigate('MoviesFav')} 
          />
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
    backgroundColor: '#fff',
    padding: 25,
    borderRadius: 10,
    elevation: 3
  },

  title: {
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 15
  },

  text: {
    fontSize: 16,
    marginBottom: 20,
    textAlign: 'center'
  },

  button: {
    marginVertical: 6
  }
});