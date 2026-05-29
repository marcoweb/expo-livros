import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    card : {
        backgroundColor: "#fffdf8",
        borderRadius: 20,
        padding: 18,
        gap: 12,
        borderWidth: 1,
        borderColor: "#eadfcd"
    },
    statusText: {
        color: "#1f2937",
        fontSize: 14,
        fontWeight: "600"
    },
    title: {
        color: "#1f2937",
        fontSize: 28,
        fontWeight: "800"
    },
    sectionTitle: {
        color: "#1f2937",
        fontSize: 14
    },
    chipGroup: {
        flexDirection: "row",
        flexWrap: "wrap",
        gap: 10
    },
    chip: {
        backgroundColor: "#efe6d8",
        borderRadius: 999,
        paddingHorizontal: 14,
        paddingVertical: 10
    }
});