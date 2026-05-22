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
    
};
