# Expo13Hooks ⚙

# React Native Hooks, Context & Persistent Authentication

In previous lessons we built a complete **Expense Tracker Mobile App** using:

* React Native (Expo Router)
* Navigation (Stack, Tabs, Drawer)
* REST APIs
* FastAPI backend
* Axios services
* Authentication

However, authentication was still **stored in memory**.

This means:

❌ User is logged out when the app restarts.

In this lesson we improve the architecture using:

* **React Hooks**
* **useContext**
* **Auth Provider**
* **AsyncStorage**
* **Persistent Login**

---

# Topics Covered

This lesson introduces:

* React Hooks overview
* `useState`
* `useEffect`
* `useContext`
* `useMemo`
* `useCallback`
* Context API
* Global authentication state
* AsyncStorage
* Persistent login
* AuthProvider pattern

---

# What Are React Hooks?

Hooks allow functional components to use:

* state
* lifecycle methods
* shared logic

without writing **class components**.

Example:

```tsx
const [count, setCount] = useState(0);
```

---

# useState

Manages component state.

Example:

```tsx
const [email, setEmail] = useState("");
```

Used for:

* form inputs
* API data
* UI state

---

# useEffect

Runs side effects after render.

Example:

```tsx
useEffect(() => {
  console.log("Component Mounted");
}, []);
```

Common uses:

* API calls
* loading data
* timers
* subscriptions

Example with API:

```tsx
useEffect(() => {
  loadTransactions();
}, []);
```

---

# useContext

Used for **global state management**.

Example:

```tsx
import { createContext, useContext } from "react";

const UserContext = createContext("");

function Home() {
  const user = useContext(UserContext);
  return <Text>{user}</Text>;
}
```

Instead of passing props through many components:

```
App
 └─ Screen
     └─ Component
         └─ Child
```

Context allows:

```
Any Component → Global State
```

---

# Why Use Context for Authentication?

Authentication data must be accessible from many screens:

* Dashboard
* Transactions
* Budget
* Profile
* Logout

Instead of calling `authService.getCurrentUser()` everywhere, we create a **global AuthContext**.

Benefits:

* Centralized authentication
* Persistent login
* Cleaner code
* Easier logout

---

# AsyncStorage

AsyncStorage allows us to store data locally on the device.

Install:

```bash
npm install @react-native-async-storage/async-storage
```

Example:

```tsx
await AsyncStorage.setItem("user", JSON.stringify(user));
```

Retrieve:

```tsx
const user = await AsyncStorage.getItem("user");
```

---

# Updated Project Structure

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
├── context
│   └── auth-context.tsx
│
├── services
│   ├── auth-service.ts
│   ├── transaction-service.ts
│   └── budget-service.ts
│
├── config
│   └── api.ts
│
├── styles
│   └── styles.ts
│
├── types
│   ├── transaction.ts
│   └── budget.ts
```

---

# Auth Context

File:

```
src/context/auth-context.tsx
```

This context manages:

* logged-in user
* login function
* logout function
* persistent storage

```tsx
import { createContext, useContext, useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { authService } from "../services/auth-service";

type AuthContextType = {
  user: any;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
};

const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider = ({ children }: any) => {

  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    loadStoredUser();
  }, []);

  const loadStoredUser = async () => {
    const stored = await AsyncStorage.getItem("user");
    if (stored) {
      setUser(JSON.parse(stored));
    }
  };

  const login = async (email: string, password: string) => {

    const res = await authService.login(email, password);

    const loggedUser = res.user;

    setUser(loggedUser);

    await AsyncStorage.setItem(
      "user",
      JSON.stringify(loggedUser)
    );

  };

  const logout = async () => {

    setUser(null);

    await AsyncStorage.removeItem("user");

  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {

  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }

  return context;
};
```

---

# Wrap App with AuthProvider

In **root layout**:

```
src/app/_layout.tsx
```

```tsx
import { AuthProvider } from "../context/auth-context";

export default function RootLayout() {

  return (
    <AuthProvider>
      <Slot />
    </AuthProvider>
  );

}
```

---

# Updated Login Screen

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
  KeyboardAvoidingView
} from "react-native";

import { useState } from "react";
import { useRouter } from "expo-router";
import styles from "../../styles/styles";
import { useAuth } from "../../context/auth-context";

export default function Login() {

  const router = useRouter();
  const { login } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {

    await login(email, password);

    router.replace("/(drawer)/(tabs)/dashboard");

  };

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior="padding">

      <View style={styles.container}>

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

      </View>

    </KeyboardAvoidingView>
  );
}
```

---

# Updated Transactions Screen

Now using **AuthContext instead of authService**.

```
src/app/(drawer)/(tabs)/transactions.tsx
```

```tsx
import { View, Text, ScrollView } from "react-native";
import { useEffect, useState } from "react";

import styles from "../../../styles/styles";
import { transactionService } from "../../../services/transaction-service";
import { useAuth } from "../../../context/auth-context";
import { TransactionResponse } from "../../../types/transaction";

export default function Transactions() {

  const { user } = useAuth();

  const [transactions, setTransactions] =
    useState<TransactionResponse[]>([]);

  useEffect(() => {

    const loadTransactions = async () => {

      if (!user) return;

      const isAdmin = user.role === "admin";

      const data = isAdmin
        ? await transactionService.getAll()
        : await transactionService.getByUser(user.id);

      setTransactions(data || []);
    };

    loadTransactions();

  }, [user]);

  return (
    <View style={styles.container}>

      <Text style={styles.title}>Transactions</Text>

      <ScrollView>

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

# Updated Budget Screen

```
src/app/(drawer)/(tabs)/budget.tsx
```

```tsx
import { View, Text } from "react-native";
import { useEffect, useState } from "react";

import styles from "../../../styles/styles";
import { budgetService } from "../../../services/budget-service";
import { BudgetResponse } from "../../../types/budget";
import { useAuth } from "../../../context/auth-context";

export default function Budget() {

  const { user } = useAuth();

  const [budget, setBudget] =
    useState<BudgetResponse | null>(null);

  useEffect(() => {

    const loadBudget = async () => {

      if (!user) return;

      const data =
        await budgetService.getByUser(user.id);

      setBudget(data?.[0] || null);

    };

    loadBudget();

  }, [user]);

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

        </View>

      )}

    </View>

  );

}
```

---

# Authentication Architecture

```
Login Screen
     │
     ▼
AuthContext
     │
     ▼
AuthService
     │
     ▼
FastAPI API
     │
     ▼
PostgreSQL
```

---

# Benefits of AuthContext

* Global authentication state
* Persistent login
* Cleaner architecture
* No hardcoded userId
* Reusable hooks (`useAuth()`)

---

# 🎓 Final Outcome After All Units

Students now understand:

* React Native basics
* Forms & Inputs
* Navigation (Stack, Tabs, Drawer)
* REST APIs
* Axios services
* Authentication
* AsyncStorage
* React Hooks
* Context API
* Mobile architecture
* Full Expense Tracker workflow