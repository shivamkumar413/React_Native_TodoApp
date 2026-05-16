import { Text, View, StyleSheet, TextInput } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Plus } from 'lucide-react-native'
import InputComponent from "@/Components/InputComponent/InputComponent";

export default function Index() {
  return (
    <SafeAreaView style={styles.container}>
      <InputComponent />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

});
