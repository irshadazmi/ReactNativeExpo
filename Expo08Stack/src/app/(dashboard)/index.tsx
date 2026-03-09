import { View, Text, Pressable } from "react-native";
import { useRouter } from "expo-router";
import styles from "../../styles/styles";

export default function Dashboard() {

  const router = useRouter();

  return (

    <View style={styles.container}>

      <Text style={styles.title}>
        Dashboard
      </Text>

      <Pressable
        style={styles.button}
        onPress={() => router.push("/(dashboard)/expense")}
      >
        <Text style={styles.buttonText}>
          View Expenses
        </Text>
      </Pressable>

    </View>

  );

}