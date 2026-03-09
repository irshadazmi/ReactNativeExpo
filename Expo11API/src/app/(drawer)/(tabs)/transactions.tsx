import { View, Text, ScrollView } from "react-native";
import { useEffect, useState } from "react";
import { TransactionResponse } from "../../../types/transaction";
import styles from "../../../styles/styles";
import { transactionService } from "../../../services/transaction-service";

export default function Transactions() {
  const [transactions, setTransactions] = useState<TransactionResponse[]>([]);

  const currentUserId = 1;
  const isSuperAdmin = false;

  useEffect(() => {
    const loadTransactions = async () => {
      const data = isSuperAdmin
        ? await transactionService.getAll()
        : await transactionService.getByUser(currentUserId);

      setTransactions(data || []);
    };
    loadTransactions();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Transactions</Text>

      <ScrollView style={{ flex: 1 }}>
        {transactions.map((item) => (
          <View key={item.id} style={styles.card}>
            <Text style={styles.cardTitle}>{item.description}</Text>
            <Text style={styles.cardText}>Amount: ₹{item.amount}</Text>
            <Text style={styles.cardText}>Type: {item.type}</Text>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}