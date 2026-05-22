import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { Text, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

import { getHealth } from './services/api';

import { styles } from './components/styles';

import { ApiStatusCard } from './components/ApiStatusCard';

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
        <ApiStatusCard healthStatus={healthStatus} />

        <Text style={styles.title}>Catalogo de Livros</Text>

      </SafeAreaView>
    </SafeAreaProvider>
  );
}
