// src/app/(drawer)/(tabs)/budget.tsx
import { View, Text } from "react-native";
import { useEffect, useState } from "react";

import styles from "../../../styles/styles";
import { budgetService } from "../../../services/budget-service";
import { BudgetResponse } from "../../../types/budget";
import { authService } from "../../../services/auth-service";

export default function Budget() {

  const [budget, setBudget] = useState<BudgetResponse | null>(null);

  useEffect(() => {

    const loadBudget = async () => {

      try {

        const user = await authService.getCurrentUser();

        if (!user) return;

        const data = await budgetService.getByUser(user.id);

        setBudget(data?.[0] || null);

      } catch (error) {

        console.log("Failed to load budget:", error);

      }

    };

    loadBudget();

  }, []);

  return (

    <View style={styles.container}>

      {!budget ? (

        <Text>No budget found</Text>

      ) : (

        <View style={styles.card}>

          <Text style={styles.cardTitle}>
            {budget.name}
          </Text>

          <Text style={styles.cardText}>
            Amount: {budget.currency} {budget.amount}
          </Text>

          <Text style={styles.cardText}>
            Period: {budget.period}
          </Text>

          <Text style={styles.cardText}>
            Effective From: {budget.effective_from}
          </Text>

          {budget.effective_to && (
            <Text style={styles.cardText}>
              Effective To: {budget.effective_to}
            </Text>
          )}

        </View>

      )}

    </View>

  );

}