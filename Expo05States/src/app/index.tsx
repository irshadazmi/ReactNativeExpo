import { View, Text, Button } from "react-native";
import { useState } from "react";
import styles from "../styles/styles";
import Header from "../components/header";

export default function App() {

  const [message, setMessage] = useState("Hello World!");

  return (
    <View style={styles.container}>
      <Header />
      <Text style={styles.welcome}>
        {message}
      </Text>
      <Text style={styles.separator} />
      <Button 
        title="Change Message"
        onPress={() => setMessage("Welcome to ExpenseApp!")}
      />
    </View>
  );
}