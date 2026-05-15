import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

import { getHealth } from './services/api';

export default function App() {
  const [healthStatus, setHealthStatus] = useState("Carregando...")
  const [loading, setLoading] = useState(true)
  const [refreshing, setRefreshing] = useState(false)

  async function loadData(isRefresh = false) {
    if(isRefresh) {
      setRefreshing(true);
    } else {
      setLoading(true);
    }

    const health = await getHealth();

    setHealthStatus(health.status)
  }

  useEffect(() => {
    loadData();
  }, []);

  return (
    <SafeAreaProvider>
      <SafeAreaView>
        <View>
          <Text>Conexão com API</Text>
          <View>
            <Text>status: {healthStatus}</Text>
          </View>
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
