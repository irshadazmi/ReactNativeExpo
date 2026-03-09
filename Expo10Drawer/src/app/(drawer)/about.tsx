import { View, Text } from "react-native";
import styles from "../../styles/styles";

export default function About() {

  return (
    <View style={styles.container}>
      <Text style={styles.title}>About</Text>
      <Text>ExpenseApp Version 1.0</Text>
    </View>
  );

}