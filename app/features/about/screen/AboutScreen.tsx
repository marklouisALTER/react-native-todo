import { Button, Text, View } from "react-native";
import type { RootStackParamList } from "@/navigation";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";

type props = NativeStackScreenProps<RootStackParamList, 'About'>;

export default function AboutScreen({ navigation }: props){
    return (
        <View className="flex-col gap-5 bg-white items-center justify-center">
            <Text className="text-blue-500">This is the About Page</Text>
            <Button title="Go to Home Page" onPress={() => navigation.navigate('Home')} />
        </View>
    )
}