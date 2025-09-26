import * as SecureStore from "expo-secure-store";
import AsyncStorage from "@react-native-async-storage/async-storage";

export const saveToken = async (key: string, value: string) => {
    await SecureStore.setItemAsync(key, value);
}

export const getToken = async(key: string) => {
    const v = await SecureStore.getItemAsync(key);
    return v ?? null;
}

export const deleteToken = async(key: string) => {
    await SecureStore.deleteItemAsync(key);
}

export const saveItem = async (key: string, value: any) =>
  AsyncStorage.setItem(key, JSON.stringify(value));
export const getItem = async (key: string) => {
  const v = await AsyncStorage.getItem(key);
  return v ? JSON.parse(v) : null;
};