// src/app/(drawer)/(tabs)/transactions.tsx
import { View, Text, ScrollView } from "react-native";
import { useEffect, useState } from "react";

import styles from "../../../styles/styles";
import { TransactionResponse } from "../../../types/transaction";
import { transactionService } from "../../../services/transaction-service";
import { authService } from "../../../services/auth-service";

export default function Transactions() {

  const [transactions, setTransactions] = useState<TransactionResponse[]>([]);

  useEffect(() => {

    const loadTransactions = async () => {

      const user = await authService.getCurrentUser();

      if (!user) return;

      const isSuperAdmin = user.role === "admin";

      const data = isSuperAdmin
        ? await transactionService.getAll()
        : await transactionService.getByUser(user.id);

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

            <Text style={styles.cardTitle}>
              {item.description}
            </Text>

            <Text style={styles.cardText}>
              Amount: ₹{item.amount}
            </Text>

            <Text style={styles.cardText}>
              Type: {item.type}
            </Text>

          </View>

        ))}

      </ScrollView>

    </View>
  );
}