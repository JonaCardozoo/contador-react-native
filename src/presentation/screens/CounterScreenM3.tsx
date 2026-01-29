import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { globalStyles } from '../theme/global.styles';
import { FAB } from 'react-native-paper';
import Icon from 'react-native-vector-icons/Ionicons';

export const CounterScreenM3 = () => {
  const [count, setCount] = React.useState(0);

  return (
    <View style={globalStyles.centerContainer}>
      <Text numberOfLines={1} style={globalStyles.title}>
        {count}
      </Text>
      <FAB
        style={globalStyles.button}
        onPress={() => setCount(count + 1)}
        icon="add-outline"
        onLongPress={() => setCount(0)}
        animated={false}
        color="white"
      />
    </View>
  );
};
