import { View, Text } from "react-native";
import styles from "../../../styles/styles";

export default function Dashboard() {

  return (

    <View style={styles.container}>

      <Text style={styles.title}>
        Dashboard
      </Text>

      <Text style={styles.welcome}>
        Welcome to ExpenseApp!
      </Text>

    </View>

  );

}