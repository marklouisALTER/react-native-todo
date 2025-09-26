import { Button, Text, View } from "react-native";
import { RootStackParamList } from "@/navigation";
import { NativeStackScreenProps } from "@react-navigation/native-stack";

type props = NativeStackScreenProps<RootStackParamList, 'Home'>;

export default function HomeScreen({navigation} : props){
    return (
        <View className="flex flex-col h-screen items-center justify-center">
            <Text className="text-black text-5xl font-primary font-bold text-primary">TODO APP</Text>
            <Text className="text-gray-400 text-lg font-primary mb-5">Welcome to the TODO App!</Text>
            <View className="w-1/2 flex gap-5 mt-5">
                <Button title="Get Started" onPress={() => navigation.navigate('Auth')} />
                <Button title="Go to About Page" onPress={() => navigation.navigate('About')} />
            </View>
        </View>
    )
}