import React from 'react';
import { View, Text, Image, Button, StyleSheet } from 'react-native';

export default function FoodFavScreen({ navigation }) {
  return (
    <View style={styles.container}>

      <View style={styles.card}>
        <Text style={styles.title}>Comidas favoritas</Text>

        <View style={styles.imageContainer}>
          <Image source={require('../assets/comida1.jpg')} style={styles.img} />
          <Image source={require('../assets/comida2.jpg')} style={styles.img} />
          <Image source={require('../assets/comida3.jpg')} style={styles.img} />
        </View>

        <View style={styles.button}>
          <Button title="Volver" onPress={() => navigation.navigate('AboutMe')} />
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
    padding: 20,
    borderRadius: 10,
    elevation: 3,
    alignItems: 'center'
  },

  title: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15
  },

  imageContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20
  },

  img: {
    width: 90,
    height: 90,
    marginHorizontal: 5,
    borderRadius: 10
  },

  button: {
    width: '100%'
  }
});