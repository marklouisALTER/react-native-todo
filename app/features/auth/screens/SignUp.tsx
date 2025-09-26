import React from "react"
import { Button, Text, View } from "react-native"
import { NativeStackScreenProps } from "@react-navigation/native-stack"
import { AuthTabsParamList } from "../components/AuthTabs"

type props = NativeStackScreenProps<AuthTabsParamList, 'SignUp'>;

export default function SignUpScreen({ navigation }: props){
    return(
        <View className="flex-col gap-5 bg-white items-center justify-center">
            <Text className="text-blue-500">This is the Sign Up Page</Text>
            <Button title="Go to Sign In Page" onPress={() => navigation.navigate('SignIn')} />
        </View>
    )
}