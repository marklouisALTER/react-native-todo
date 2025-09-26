import React from "react";
import { Button, Text, View } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { AuthTabsParamList } from "../components/AuthTabs";
import { SafeAreaView } from "react-native-safe-area-context";

type props = NativeStackScreenProps<AuthTabsParamList, 'SignIn'>;

export default function SignInScreen({ navigation }: props){
    return (
    <SafeAreaView className="flex-1">
        <View className="h-1/2 w-full bg-primary" />
        <View className="h-1/2 w-full bg-white" /> 

        <View className="absolute top-[44%] self-center w-[90%] max-w-[560px] bg-white p-6 rounded-md shadow">
            <View className="items-center">
                <Text className="text-2xl font-bold text-primary">Sign In</Text>
                <Text className="text-sm text-gray-500 mt-1">Sign in to your account</Text>
            </View>
        </View>
    </SafeAreaView>
    )
}