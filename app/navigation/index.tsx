import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import { HomeScreen } from "@/features/home/page";
import { AboutScreen } from "@/features/about/page";
import { AuthNavigator } from "@/features/auth/navigation";

export type RootStackParamList = {
    Home: undefined;
    About: undefined;
    Auth: undefined;
}

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function RootNavigation(){

    const linking = {
        prefixes: [typeof window !== 'undefined' && window.location.origin ? window.location.origin : 'myapp://'],
        config: {
            screens: {
                Home: '',
                About: 'about',
            }
        }
    }

    return (
        <NavigationContainer linking={linking}>
            <Stack.Navigator initialRouteName="Home" screenOptions={{ headerShown: false }}>
                <Stack.Screen name="Home" component={HomeScreen} />
                <Stack.Screen name="About" component={AboutScreen} />
                <Stack.Screen name="Auth" component={AuthNavigator} options={{ headerShown: false }}/>
            </Stack.Navigator>
        </NavigationContainer>
    )
}