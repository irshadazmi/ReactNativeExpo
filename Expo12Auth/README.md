# Expo12Auth 🔐

# React Native Authentication + REST API (ExpenseApp)

In the previous lesson (**Expo11API**) we connected the mobile app to a backend API using:

* FastAPI
* PostgreSQL
* Axios

However, the app still used a **hardcoded userId**:

```
const currentUserId = 1
```

This is not realistic for production apps.

In this lesson we implement **Authentication** so the app can:

* Login using API
* Identify the logged-in user
* Load data based on that user

---

# Topics Covered

This lesson introduces:

* Authentication flow
* Login screen
* Auth service
* Current user API
* Role-based access (Admin vs User)
* Removing hardcoded userId
* Loading user data dynamically

---

# Authentication Flow

The authentication flow works as follows:

```
Login Screen
     │
     ▼
Auth Service
     │
     ▼
POST /auth/login
     │
     ▼
User Logged In
     │
     ▼
GET /auth/me
     │
     ▼
Current User
     │
     ▼
Load Transactions / Budget
```

---

# API Endpoints Used

| Endpoint            | Purpose            |
| ------------------- | ------------------ |
| POST `/auth/login`  | Login user         |
| GET `/auth/me`      | Get logged in user |
| GET `/transactions` | Get transactions   |
| GET `/budgets`      | Get budgets        |

---

# Install Required Packages

Install Axios:

```bash
npm install axios
```

Install AsyncStorage (for future lessons):

```bash
npm install @react-native-async-storage/async-storage
```

---

# Project Structure

```
src
│
├── app
│   ├── (auth)
│   │   └── login.tsx
│   │
│   └── (drawer)
│       └── (tabs)
│           ├── dashboard.tsx
│           ├── transactions.tsx
│           └── budget.tsx
│
├── config
│   └── api.ts
│
├── services
│   ├── auth-service.ts
│   ├── transaction-service.ts
│   └── budget-service.ts
│
├── styles
│   └── styles.ts
│
├── types
│   ├── transaction.ts
│   └── budget.ts
```

---

# API Configuration

File:

```
src/config/api.ts
```

```ts
import axios from "axios";

const api = axios.create({
  baseURL: "http://192.168.29.62/api",
  timeout: 10000
});

export default api;
```

---

# Auth Service

File:

```
src/services/auth-service.ts
```

This service handles:

* Login
* Current user
* Logout

```ts
import api from "../config/api";

let currentUser: any = null;

export const authService = {

  login: async (email: string, password: string) => {

    const res = await api.post("/auth/login", {
      email,
      password
    });

    currentUser = res.data.user;

    return res.data;
  },

  getCurrentUser: async () => {

    if (currentUser) return currentUser;

    const res = await api.get("/auth/me");

    currentUser = res.data;

    return currentUser;
  },

  logout: () => {
    currentUser = null;
  }

};
```

---

# Login Screen

File:

```
src/app/(auth)/login.tsx
```

```tsx
import {
  View,
  Text,
  TextInput,
  Pressable,
  KeyboardAvoidingView,
  Image
} from "react-native";

import { useState } from "react";
import { useRouter } from "expo-router";
import styles from "../../styles/styles";
import { authService } from "@/src/services/auth-service";

export default function Login() {

  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async () => {

    try {

      await authService.login(email, password);

      router.replace("/(drawer)/(tabs)/dashboard");

    } catch (e) {

      setError("Invalid email or password");

    }

  };

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior="padding">

      <View style={styles.container}>

        <Image
          source={require("../../assets/images/expense-logo.png")}
          style={{ width: "100%", height: 150 }}
          resizeMode="contain"
        />

        <Text style={styles.title}>
          ExpenseApp Login
        </Text>

        <TextInput
          style={styles.input}
          placeholder="Email"
          value={email}
          onChangeText={setEmail}
        />

        <TextInput
          style={styles.input}
          placeholder="Password"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />

        <Pressable style={styles.button} onPress={handleLogin}>
          <Text style={styles.buttonText}>Login</Text>
        </Pressable>

        {error !== "" && (
          <Text style={styles.error}>{error}</Text>
        )}

      </View>

    </KeyboardAvoidingView>
  );
}
```

---

# Transactions Page

File:

```
src/app/(drawer)/(tabs)/transactions.tsx
```

Now the page loads transactions for the **logged-in user**.

```tsx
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
```

---

# Budget Page

File:

```
src/app/(drawer)/(tabs)/budget.tsx
```

```tsx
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
```

---

# Card UI

Transactions appear as cards.

```
┌───────────────────────┐
 Grocery
 Amount: ₹1200
 Type: Expense
└───────────────────────┘
```

---

# Updated Data Flow

```
Login Screen
      │
      ▼
Auth Service
      │
      ▼
POST /auth/login
      │
      ▼
GET /auth/me
      │
      ▼
Current User
      │
      ▼
Service Layer
      │
      ▼
FastAPI Backend
      │
      ▼
PostgreSQL
```

---

# Lesson Outcome

After completing this lesson students understand:

* How **authentication works**
* How to implement **login screen**
* How to call **POST /auth/login**
* How to retrieve current user using **GET /auth/me**
* How to remove **hardcoded userId**
* How to load user-specific data
* How to structure an **auth service**