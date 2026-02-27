import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import HomeScreen from "../screens/HomeScreen";
import ExampleEvent from "../screens/ExampleEvents";
import Counter from "../screens/Counter";
import AboutMeScreen from "../screens/AboutMeScreen";
import FoodFavScreen from "../screens/FoodFavScreen";
import MoviesFavScreen from "../screens/MoviesFavScreen";

const Stack = createNativeStackNavigator();

export default function AppNavigator(){
    return(
        <Stack.Navigator initialRouteName="Home">

            <Stack.Screen name="Home" component={HomeScreen} />
            <Stack.Screen name="ExampleEvent" component={ExampleEvent} />
            <Stack.Screen name="Counter" component={Counter} />
            <Stack.Screen name="AboutMe" component={AboutMeScreen} />
            <Stack.Screen name="FoodFav" component={FoodFavScreen} />
            <Stack.Screen name="MoviesFav" component={MoviesFavScreen} />

        </Stack.Navigator>
    );
}