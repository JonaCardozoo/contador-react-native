import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { PrimaryButton } from "../components";
import { Button } from "react-native-paper";

export const CounterScreen = () => {

    const [count, setCount] = React.useState(0);

    return (
        <View style={styles.container}>
            <Text numberOfLines={1} style={styles.text}>{count}</Text>
            <View style={styles.miniContainer}>
                <Button
                onPress={() => setCount(count - 1)}
                onLongPress={() => setCount(0)}
                mode="contained"
                >
                    Decrementar
                </Button>
                <Button
                    onPress={() => setCount(count + 1)}
                mode="contained"
                    >
                    Incrementar
                </Button>
                {/* <PrimaryButton label="-1" onPress={() => setCount(count - 1)} onLongPress={()=> setCount(0)} />
                 <PrimaryButton label="+1" onPress={() => setCount(count + 1)} /> */}
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        alignItems: 'center',
        justifyContent: 'center',
    },
    miniContainer: {
        display: 'flex',
        flexDirection: 'row',
        gap: 10,
    },
    text: {
        fontSize: 80,
        textAlign: 'center',
        fontWeight: '300',
        margin: 10,
    },
});