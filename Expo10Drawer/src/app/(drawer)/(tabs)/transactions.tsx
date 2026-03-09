import { View, Text } from "react-native";
import styles from "../../../styles/styles";

export default function Transactions() {

  return (

    <View style={styles.container}>

      <Text style={styles.title}>
        Transactions
      </Text>

      <Text style={styles.welcome}>
        Grocery: ₹1200
      </Text>

    </View>

  );

}