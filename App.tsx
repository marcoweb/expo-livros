import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { Alert, Text, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

import {
  getHealth,
  getGeneros
} from './services/api';

import { styles } from './components/styles';

import { ApiStatusCard } from './components/ApiStatusCard';
import { GenerosCard } from './components/GenerosCard';
import { Genero } from './types/genero';

export default function App() {
  const [healthStatus, setHealthStatus] = useState("Carregando...")
  const [loading, setLoading] = useState(true)
  const [refreshing, setRefreshing] = useState(false)
  const [generos, setGeneros] = useState<Genero[]>([])
  const [selectedGeneroId, setSelectedGeneroId] = useState<number | null>(null)
  const [deletingGeneroId, setDeletingGeneroId] = useState<number | null>(null)

  async function loadData(isRefresh = false) {
    if(isRefresh) {
      setRefreshing(true);
    } else {
      setLoading(true);
    }

    const health = await getHealth();
    const generos = await getGeneros();

    setHealthStatus(health.status)
    setGeneros(generos);
  }

  useEffect(() => {
    loadData();
  }, []);

  function handleAskDeleteGenero(genero: Genero) {
    Alert.alert(
      "Excluir Gênero",
      `Deseja remover "${genero.nome}" ?`,
      [
        {
          text: "Cancelar"
        },
        {
          text: "Excluir"
        }
      ]
    );
  }

  return (
    <SafeAreaProvider>
      <SafeAreaView>
        <ApiStatusCard healthStatus={healthStatus} />

        <Text style={styles.title}>Catalogo de Livros</Text>

        <GenerosCard
          generos={generos}
          selectedGeneroId={selectedGeneroId}
          deletindgeneroId={deletingGeneroId}
          onSelectGenero={setSelectedGeneroId}
          onAskDeleteGenero={handleAskDeleteGenero} />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}
