/* eslint-disable react-native/no-inline-styles */
/* eslint-disable react/no-unstable-nested-components */
import { SafeAreaView } from "react-native-safe-area-context";
// import { HelloWordScreen } from "./src/presentation/screens/HelloWorldScreen";
// import { CounterScreen } from "./src/presentation/screens/CounterScreen";
import { PaperProvider } from "react-native-paper";
import { CounterScreenM3 } from "./src/presentation/screens/CounterScreenM3";
import Icon from "react-native-vector-icons/Ionicons";

export const App = () => {
  return (
    <PaperProvider 
      settings={{
        icon: (props) => <Icon {...props} />,
      }}
    
    >
      <SafeAreaView style={{ flex: 1 }}>
        {/* <HelloWordScreen name="Matias Abella"/> */}
        <CounterScreenM3 />
      </SafeAreaView>
    </PaperProvider>
  );
}