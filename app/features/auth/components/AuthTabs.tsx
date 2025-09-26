import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import SignInScreen from "../screens/SignIn";
import SignUpScreen from "../screens/SignUp";   
import { MaterialIcons } from "@expo/vector-icons";
export type AuthTabsParamList = {
    SignIn: undefined;
    SignUp: undefined;
}

const Tab = createBottomTabNavigator<AuthTabsParamList>(); 

export default function AuthTabs(){
    return (
        <Tab.Navigator
            screenOptions={{
                headerShown: false,
                tabBarStyle: {
                    backgroundColor: 'white',
                    borderTopColor: '#eee',
                    borderTopWidth: 1,
                    height: 60,
                }
            }}
        >
            <Tab.Screen 
                name="SignIn" 
                component={SignInScreen}  
                options={{ 
                    title: 'Sign In',
                    tabBarIcon: ({ color, size }) => <MaterialIcons name="login" size={size} color={color} />
                }} 
            />
            <Tab.Screen
                name="SignUp"
                component={SignUpScreen} 
                options={{ 
                    title: 'Sign Up',
                    tabBarIcon: ({ color, size }) => <MaterialIcons name="person-add" size={size} color={color} />
                }} 
            />

        </Tab.Navigator>
    )
}