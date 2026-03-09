import { View, Text } from "react-native";
import styles from "../../styles/styles";
import Header from "@/src/components/header";

export default function Dashboard() {

  return (

    <View style={styles.container}>

      <Header title="Dashboard" />

      <Text style={styles.welcome}>
        Welcome to ExpenseApp!
      </Text>
    </View>
  );
}