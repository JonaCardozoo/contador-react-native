import { View, Text, StyleSheet } from "react-native";

interface Props {
    name?: string;
}

export const HelloWordScreen = ({name ='World'}: Props) => {
    return ( 
        <View style={styles.container}>
            <Text numberOfLines={1} ellipsizeMode="tail" style={styles.text}>Hello, {name}!</Text>
        </View>
     );
}
 

const styles= StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: '#fff',
      alignItems: 'center',
      justifyContent: 'center',
    },
    text: {
      fontSize: 50,
      textAlign: 'center',
      margin: 10,
      fontWeight: 'bold',
    },
  });   