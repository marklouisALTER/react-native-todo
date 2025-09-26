import { createNativeStackNavigator } from "@react-navigation/native-stack"
import AuthTabs, { AuthTabsParamList } from "./AuthTabs"
import SignInScreen from "../screens/SignIn";
import SignUpScreen from "../screens/SignUp";
import { Platform } from "react-native";

const Stack = createNativeStackNavigator<AuthTabsParamList>();

function AuthStack(){
    return (
        <Stack.Navigator initialRouteName="SignIn" screenOptions={{ headerShown: false }}>
            <Stack.Screen name="SignIn" component={SignInScreen} options={{ title: 'Sign In' }} />
            <Stack.Screen name="SignUp" component={SignUpScreen} options={{ title: 'Sign Up' }} />
        </Stack.Navigator>
    )
}

export default function AuthNavigator(){
    if(Platform.OS === 'web'){
        return <AuthTabs />
    }
    return <AuthTabs />
}