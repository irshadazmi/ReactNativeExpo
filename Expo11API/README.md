# Expo11API 🌐

# React Native + REST API Integration (ExpenseApp)

In previous lessons we built the **ExpenseApp UI** with:

* Forms (Login)
* Stack Navigation
* Tabs
* Drawer Navigation

However, the app still uses **hardcoded data**.

Example:

```
Username: admin
Password: 1234
```

In this lesson we connect the mobile app to a **real backend API** using:

* **FastAPI**
* **PostgreSQL**
* **Axios**

---

# Topics Covered

This lesson introduces:

* REST API basics
* JSON data exchange
* Axios HTTP client
* API configuration file
* Service layer architecture
* Filtering data by `userId`
* Displaying API data using **FlatList**
* Simple **Card UI**

---

# REST API Basics

A **REST API** allows applications to communicate with a server.

```
Mobile App → REST API → Database
```

Example request:

```
GET /transactions?user_id=1
```

---

# Common REST Methods

| Method | Purpose     |
| ------ | ----------- |
| GET    | Fetch data  |
| POST   | Send data   |
| PUT    | Update data |
| DELETE | Remove data |

---

# JSON Data Format

APIs exchange data using **JSON**.

Example:

```json
{
  "username": "admin",
  "password": "1234"
}
```

---

# Install Required Packages

Install Axios:

```bash
npm install axios
```

Install Drawer Navigation (if not installed earlier):

```bash
npm install @react-navigation/drawer
```

Install AsyncStorage (for authentication later):

```bash
npm install @react-native-async-storage/async-storage
```

---

# Project Structure

```
src
│
├── app
│   └── (tabs)
│       ├── dashboard.tsx
│       ├── transactions.tsx
│       └── budget.tsx
│
├── config
│   └── api.ts
│
├── services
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

# Why Use API Configuration?

Instead of repeating the API URL in every file, we create **one shared Axios instance**.

```
Screen → Service → API Config → Backend
```

Benefits:

* Cleaner code
* Reusable API configuration
* Easier to maintain

---

# API Configuration

Create:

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

All API calls will now use this instance.

---

# Transaction Service

Create:

```
src/services/transaction-service.ts
```

```ts
import { TransactionResponse } from "../types/transaction";
import api from "../config/api";

export const transactionService = {

  getByUser: async (userId: number) => {
    const res = await api.get<TransactionResponse[]>("/transactions", {
      params: { user_id: userId },
    });
    return res.data;
  },

  getAll: async () => {
    const res = await api.get<TransactionResponse[]>("/transactions");
    return res.data;
  },

};
```

---

# Budget Service

Create:

```
src/services/budget-service.ts
```

```ts
import api from "../config/api";
import { BudgetResponse } from "../types/budget";

export const budgetService = {

  getByUser: async (userId: number) => {
    const res = await api.get<BudgetResponse[]>("/budgets", {
      params: { user_id: userId },
    });
    return res.data;
  },

};
```

# Auth Service

Create:

```
src/services/suth-service.ts
```

```tsx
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

  getCurrentUser: () => currentUser,

  logout: () => {
    currentUser = null;
  }
};
```

---

# Transactions Page

```
src/app/(tabs)/transactions.tsx
```

```tsx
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
```

---

# Budget Page

```
src/app/(tabs)/budget.tsx
```

```tsx
import { View, Text } from "react-native";
import { useEffect, useState } from "react";

import styles from "../../../styles/styles";
import { budgetService } from "../../../services/budget-service";
import { BudgetResponse } from "../../../types/budget";

export default function Budget() {
  const [budget, setBudget] = useState<BudgetResponse | null>(null);
  const currentUserId = 1;

  useEffect(() => {
    const loadBudget = async () => {
      try {
        const data = await budgetService.getByUser(currentUserId);
        setBudget(data?.[0] || null); // take first budget or null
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
          <Text style={styles.cardTitle}>{budget.name}</Text>
          <Text style={styles.cardText}>
            Amount: {budget.currency} {budget.amount}
          </Text>
          <Text style={styles.cardText}>Period: {budget.period}</Text>
          <Text style={styles.cardText}>Effective From: {budget.effective_from}</Text>
          {budget.effective_to && (
            <Text style={styles.cardText}>Effective To: {budget.effective_to}</Text>
          )}
        </View>
      )}
    </View>
  );
}
```

---

# Card UI Example

Transactions appear as **cards**.

```
┌───────────────────────┐
 Grocery
 Amount: ₹1200
 Type: Expense
└───────────────────────┘
```

---

# Add Card Styles

Update:

```
src/styles/styles.ts
```

```ts
card: {
  backgroundColor: "#ffffff",
  padding: 16,
  borderRadius: 8,
  marginBottom: 12,
  elevation: 2
},

cardTitle: {
  fontSize: 16,
  fontWeight: "600",
  marginBottom: 6
},

cardText: {
  fontSize: 14,
  marginBottom: 2
}
```

---

# Backend Setup (FastAPI)

Students **do not build the backend**, they only **run it**.

---

# Install PostgreSQL

Install:

```
PostgreSQL
PGAdmin4
```

---

# Restore Database

Use backup file:

```
expensedb_backup.sql
```

Steps:

1. Open **PGAdmin4**
2. Create database:

```
expensedb
```

3. Open **Query Tool**
4. Run the SQL backup.

Tables created:

```
users
transactions
budget
```

---

# Install Python

Install:

```
Python 3.10+
```

Verify installation:

```bash
python --version
```

---

# Create Backend Environment

Navigate to backend folder:

```bash
cd backend-api
```

Create virtual environment:

```bash
python -m venv .venv
```

---

# Activate Environment

```bash
.\.venv\Scripts\activate
```

---

# Install Dependencies

```bash
pip install -r requirements.txt
```

Upgrade pip:

```bash
python -m pip install --upgrade pip
```

---

# Run FastAPI Server

```bash
uvicorn app.main:app --host 0.0.0.0 --port 8000 --reload
```

API will run at:

```
http://192.168.29.62:8000/docs
```

---

# API Data Flow

```
React Native Screen
        │
        ▼
Service Layer
(transaction-service.ts)
        │
        ▼
API Configuration
(api.ts)
        │
        ▼
FastAPI Backend
        │
        ▼
PostgreSQL Database
```

---

# Lesson Outcome

After completing this lesson students understand:

* What **REST APIs** are
* How mobile apps communicate with backend servers
* How to use **Axios**
* How to create **service-based API architecture**
* How to filter data using **userId**
* How to display data using **FlatList**
* How to design UI using **Card components**