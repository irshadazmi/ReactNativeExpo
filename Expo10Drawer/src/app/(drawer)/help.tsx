import { View, Text } from "react-native";
import styles from "../../styles/styles";

export default function Help() {

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Help</Text>
      <Text>Help and support information.</Text>
    </View>
  );

}