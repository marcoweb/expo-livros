import { Pressable, Text, TextInput, View } from "react-native";

import { styles } from "./styles";

type CreateGeneroCardProps = {
  value: string;
  submitting: boolean;
  onChangeValue: (value: string) => void;
  onSubmit: () => void;
}

export function CreateGeneroCard ({
    value,
    submitting,
    onChangeValue,
    onSubmit
} : CreateGeneroCardProps) {
    return (
        
    );
}