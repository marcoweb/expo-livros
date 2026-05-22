import { Text, View } from "react-native";

import { styles } from "./styles";

type ApiStatusCardProps = {
    healthStatus: string
}

export function ApiStatusCard({ healthStatus }: ApiStatusCardProps) {
    return (
        <View style={styles.card}>
            <Text style={styles.statusText}>Status: {healthStatus}</Text>
        </View>
    );
}