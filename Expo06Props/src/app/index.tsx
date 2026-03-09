import { Button, Text, TextInput, View } from "react-native";
import Header from "../components/header";
import styles from "../styles/styles";
import { use, useRef } from "react";

export default function Index() {
  const inputRef = useRef<TextInput>(null);
  return (
    <View style={styles.container}>
      <Header title="ExpenseApp" />
      <Text style={styles.welcome}>
        Welcome to ExpenseApp!
      </Text>
      <Text style={styles.separator} />
      <TextInput ref={inputRef} placeholder="Expense Amount" style={styles.textInput} />
      <Button title="Add Expense" onPress={() => inputRef.current?.focus()} />
    </View>
  );
}
