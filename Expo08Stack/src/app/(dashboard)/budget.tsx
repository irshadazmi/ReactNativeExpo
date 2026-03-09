import { View, Text } from "react-native";
import styles from "../../styles/styles";

export default function Budget() {

  return (

    <View style={styles.container}>

      <Text style={styles.title}>
        Monthly Budget
      </Text>

      <Text style={styles.welcome}>
        Budget: ₹25,000
      </Text>

      <Text style={styles.welcome}>
        Spent: ₹8,500
      </Text>

    </View>

  );

}