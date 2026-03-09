import { View, Text, Pressable } from "react-native";
import { useRouter } from "expo-router";
import styles from "../../styles/styles";

export default function Expense() {

  const router = useRouter();

  return (

    <View style={styles.container}>

      <Text style={styles.title}>
        Expense Details
      </Text>

      <Text style={styles.welcome}>
        Grocery: ₹1200
      </Text>

      <Pressable
        style={styles.button}
        onPress={() => router.push("/(dashboard)/budget")}
      >
        <Text style={styles.buttonText}>
          View Monthly Budget
        </Text>
      </Pressable>

    </View>

  );

}