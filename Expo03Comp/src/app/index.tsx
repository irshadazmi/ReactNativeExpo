import { Button, Text, TextInput, View } from "react-native";
import Header from "../components/header";
import styles from "../styles/styles";

export default function Index() {
  return (
    <View style={styles.container}>
      <Header />
      <Text style={styles.welcome}>Welcome to ExpenseApp!</Text>
      <Text style={styles.separator} />
      <TextInput placeholder="Expense Amount" style={styles.textInput} />
      <Button title="Add Expense" />
    </View>
  );
}
