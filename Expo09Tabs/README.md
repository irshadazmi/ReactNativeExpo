# Expo09Tabs 📑

# Bottom Tab Navigation in React Native (ExpenseApp)

In the previous lesson (**Expo08Stack**) we learned **Stack Navigation** and created the following navigation flow:

```
Login → Dashboard → Expense → Budget
```

In many real mobile apps, users need to switch quickly between **main sections** of the app.

Examples:

* WhatsApp
* Instagram
* YouTube
* Banking Apps

These apps use **Bottom Tab Navigation**.

---

# What is Tab Navigation?

Tab Navigation allows users to switch between screens using **tabs at the bottom of the screen**.

Example:

```
Dashboard   Transactions   Budget
```

Each tab represents a **main section of the app**.

---

# Topics Covered

This lesson introduces:

* Bottom Tab Navigation
* Tab layout using **Expo Router**
* Tab icons
* Switching between screens
* Navigation after login

---

# Navigation Flow

After login, the user lands on the **Dashboard tab**.

```
Login
  ↓
Tabs Navigation
 ├── Dashboard
 ├── Transactions
 └── Budget
```

Users can switch between tabs instantly.

---

# Updated Folder Structure

```
Expo09Tabs
│
├── app
│   ├── index.tsx
│   ├── _layout.tsx
│
│   ├── (auth)
│   │   ├── login.tsx
│   │   └── register.tsx
│
│   └── (tabs)
│       ├── _layout.tsx
│       ├── dashboard.tsx
│       ├── transactions.tsx
│       └── budget.tsx
│
├── assets
│   └── expense-logo.png
│
├── styles
│   └── styles.ts
│
├── ui
│   └── icon-symbol.tsx
```

---

# Root Layout

`app/_layout.tsx`

```tsx
import { Slot } from "expo-router";

export default function RootLayout() {
  return <Slot />;
}
```

This layout simply renders the active route.

---

# App Start Page

`app/index.tsx`

When the app starts, it redirects to the login page.

```tsx
import { Redirect } from "expo-router";

export default function Index() {
  return <Redirect href="/login" />;
}
```

---

# Login Page Navigation

`app/(auth)/login.tsx`

After successful login, the user is redirected to the **Dashboard tab**.

```tsx
const handleLogin = () => {

  if (username === "admin" && password === "1234") {
    router.replace("/(tabs)/dashboard");
  } else {
    setError("Invalid username or password");
  }

};
```

### Why `replace()`?

`replace()` replaces the current screen instead of adding a new one.

```
Login → Dashboard Tabs
```

This prevents users from going **back to the Login page** after logging in.

---

# Tab Layout

`app/(tabs)/_layout.tsx`

This file creates the **Bottom Tab Navigator**.

```tsx
import { Tabs } from "expo-router";
import IconSymbol from "../../ui/icon-symbol";

export default function TabLayout() {

  return (

    <Tabs>

      <Tabs.Screen
        name="dashboard"
        options={{
          title: "Dashboard",
          tabBarIcon: ({ color }) => (
            <IconSymbol name="house.fill" size={24} color={color} />
          )
        }}
      />

      <Tabs.Screen
        name="transactions"
        options={{
          title: "Transactions",
          tabBarIcon: ({ color }) => (
            <IconSymbol name="list.bullet.rectangle" size={24} color={color} />
          )
        }}
      />

      <Tabs.Screen
        name="budget"
        options={{
          title: "Budget",
          tabBarIcon: ({ color }) => (
            <IconSymbol name="dollarsign.circle.fill" size={24} color={color} />
          )
        }}
      />

    </Tabs>

  );

}
```

---

# Dashboard Tab

`app/(tabs)/dashboard.tsx`

```tsx
import { View, Text } from "react-native";
import styles from "../../styles/styles";

export default function Dashboard() {

  return (

    <View style={styles.container}>

      <Text style={styles.title}>
        Dashboard
      </Text>

      <Text style={styles.welcome}>
        Welcome to ExpenseApp!
      </Text>

    </View>

  );

}
```

---

# Transactions Tab

`app/(tabs)/transactions.tsx`

```tsx
import { View, Text } from "react-native";
import styles from "../../styles/styles";

export default function Transactions() {

  return (

    <View style={styles.container}>

      <Text style={styles.title}>
        Transactions
      </Text>

      <Text style={styles.welcome}>
        Grocery: ₹1200
      </Text>

    </View>

  );

}
```

---

# Budget Tab

`app/(tabs)/budget.tsx`

```tsx
import { View, Text } from "react-native";
import styles from "../../styles/styles";

export default function Budget() {

  return (

    <View style={styles.container}>

      <Text style={styles.title}>
        Budget
      </Text>

      <Text style={styles.welcome}>
        Monthly Budget: ₹25,000
      </Text>

      <Text style={styles.welcome}>
        Spent: ₹8,500
      </Text>

    </View>

  );

}
```

---

# Tab Navigation UI

The bottom tab bar will look like this:

```
🏠 Dashboard   📋 Transactions   💰 Budget
```

Users can switch between screens instantly.

---

# Why Tabs Are Useful

Tabs are used for **top-level navigation**.

Examples:

| App          | Tabs                         |
| ------------ | ---------------------------- |
| WhatsApp     | Chats, Status, Calls         |
| Instagram    | Home, Search, Reels, Profile |
| Banking Apps | Accounts, Payments, Cards    |

---

# Lesson Outcome

After completing this lesson students understand:

* What **Bottom Tab Navigation** is
* How to create tabs using **Expo Router**
* How to add icons to tabs
* How to switch between screens