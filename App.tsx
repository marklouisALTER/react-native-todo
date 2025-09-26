 import "./global.css";
import RootNavigation from '@/navigation';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { createAsyncStoragePersister } from "@tanstack/query-async-storage-persister";
import AsyncStorage from "@react-native-async-storage/async-storage"
import { PersistQueryClientProvider } from "@tanstack/react-query-persist-client";
import { queryClient } from "@/api/client";
export default function App() {

  const persister = createAsyncStoragePersister({
    storage: AsyncStorage,
  })

  return (
    <PersistQueryClientProvider
      client={queryClient}
      persistOptions={{persister}}
    >
      <SafeAreaProvider>
        <RootNavigation />
        <StatusBar style="auto" />
      </SafeAreaProvider>
    </PersistQueryClientProvider>
  );
}
