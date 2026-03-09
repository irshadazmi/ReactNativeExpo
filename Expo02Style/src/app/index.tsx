import { Text, View, StyleSheet } from "react-native";
import styles from "../styles/styles";

export default function Index() {
  return (
    <View
      style={styles.container}
    >
      <Text style={styles.title}>
        ExpenseApp
      </Text>
      <Text style={styles.welcome}>
        Welcome to ExpenseApp!
      </Text>
    </View>
  );
}
