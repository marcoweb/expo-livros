import { Pressable, Text, View } from "react-native";

import { styles } from "./styles";
import { Genero } from "../types/genero";

type GenerosCardProps = {
    generos: Genero[],
    selectedGeneroId: number | null,
    deletindgeneroId: number | null,
    onSelectGenero: (id: number) => void,
    onAskDeleteGenero: (genero: Genero) => void
};

export function GenerosCard({
    generos,
    selectedGeneroId,
    deletindgeneroId,
    onSelectGenero,
    onAskDeleteGenero
} : GenerosCardProps) {
    return (
        <View style={styles.card}>
            <Text style={styles.sectionTitle}>Generos</Text>
            <View style={styles.chipGroup}>
                {generos.map((genero) => {
                    const selected = genero.id === selectedGeneroId;
                    const pending = deletindgeneroId == genero.id;

                    return (
                        <Pressable
                            style={styles.chip}
                            onPress={() => onSelectGenero(genero.id)}
                            onLongPress={() => onAskDeleteGenero(genero)}
                            delayLongPress={350}>
                            <Text>{genero.nome}</Text>
                        </Pressable>
                    );
                })}
            </View>
        </View>
    );
};
