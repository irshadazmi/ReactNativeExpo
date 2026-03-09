# Expo08Stack 🧭

# Stack Navigation in React Native (ExpenseApp)

In the previous lesson (**Expo07Forms**) we created a **Login Form** and navigated to the **Dashboard page**.

```text
Login → Dashboard
```

In this lesson we extend the app by adding **multiple screens** inside the dashboard using **Stack Navigation**.

New navigation flow:

```text
Login
  ↓
Dashboard
  ↓
Expense Details
  ↓
Monthly Budget
```

---

# Topics Covered

This lesson introduces:

* Stack Navigation
* Screen navigation flow
* Back navigation
* Relationship between **Slot and Stack**
* Navigation using **Expo Router**

---

# From Slot → Stack

In the previous lesson we used **Slot**.

Example:

```tsx
import { Slot } from "expo-router";

export default function Layout() {
  return <Slot />;
}
```

`Slot` simply renders the **current page**.

```
Layout
   │
   ▼
Current Screen
```

But `Slot` does not provide:

* Back button
* Navigation history
* Screen transitions

To support these features we use **Stack Navigation**.

---

# What is Stack Navigation?

Stack navigation works like a **stack of cards**.

Each new screen appears **on top of the previous screen**.

Example:

```
Budget Screen
------------------

Expense Screen
------------------

Dashboard Screen
```

Pressing **Back** removes the top screen.

---

# Project Folder Structure

Correct folder structure for this lesson:

```
Expo08Stack
│
├── app
│   ├── index.tsx
│   ├── _layout.tsx
│
│   ├── (auth)
│   │   ├── login.tsx
│   │   └── register.tsx
│
│   └── (dashboard)
│       ├── _layout.tsx
│       ├── index.tsx
│       ├── expense.tsx
│       └── budget.tsx
│
├── assets
│   └── expense-logo.png
│
├── styles
│   └── styles.ts
```

Explanation:

| Folder      | Purpose                    |
| ----------- | -------------------------- |
| (auth)      | Login and register screens |
| (dashboard) | Main application screens   |
| _layout.tsx | Controls navigation        |
| styles      | Global styles              |

---

# Root Layout

`app/_layout.tsx`

The root layout renders the active route.

```tsx
import { Slot } from "expo-router";

export default function RootLayout() {
  return <Slot />;
}
```

---

# App Start Page

`app/index.tsx`

When the app starts it redirects to the login page.

```tsx
import { Redirect } from "expo-router";

export default function Index() {
  return <Redirect href="/login" />;
}
```

---

# Login Page

`app/(auth)/login.tsx`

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

export default function Login() {

  const router = useRouter();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = () => {

    if (username === "admin" && password === "1234") {
      router.replace("/(dashboard)");
    } else {
      setError("Invalid username or password");
    }

  };

  return (

    <KeyboardAvoidingView style={{ flex: 1 }} behavior="padding">

      <View style={styles.container}>

        <Image
          source={require("../../assets/expense-logo.png")}
          style={{ width: "100%", height: 150 }}
          resizeMode="contain"
        />

        <Text style={styles.title}>
          ExpenseApp Login
        </Text>

        <TextInput
          style={styles.input}
          placeholder="Username"
          value={username}
          onChangeText={setUsername}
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

# Dashboard Layout (Stack Navigation Starts Here)

`app/(dashboard)/_layout.tsx`

```tsx
import { Stack } from "expo-router";

export default function DashboardLayout() {

  return (
    <Stack>
      <Stack.Screen
        name="index"
        options={{ title: "Dashboard", headerLeft: () => null }}
      />

      <Stack.Screen
        name="expense"
        options={{ title: "Expense Details" }}
      />

      <Stack.Screen
        name="budget"
        options={{ title: "Monthly Budget" }}
      />
    </Stack>
  );

}
```

The **Dashboard screen does not show a back button**, because it is the root of the stack.

---

# Dashboard Page

`app/(dashboard)/index.tsx`

```tsx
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
```

---

# Expense Page

`app/(dashboard)/expense.tsx`

```tsx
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
```

---

# Budget Page

`app/(dashboard)/budget.tsx`

```tsx
import { View, Text } from "react-native";
import styles from "../../styles/styles";

export default function Budget() {

  return (

    <View style={styles.container}>

      <Text style={styles.title}>
        Monthly Budget
      </Text>

      <Text style={styles.welcome}>
        Budget: ₹25,000
      </Text>

      <Text style={styles.welcome}>
        Spent: ₹8,500
      </Text>

    </View>

  );

}
```

---

# Navigation Flow

```
Login
  ↓
Dashboard
  ↓
Expense Details
  ↓
Monthly Budget
```

Back navigation works automatically:

```
Budget
 ↑
Expense
 ↑
Dashboard
```

---

# Styles File

`styles/styles.ts`

```tsx
import { StyleSheet } from "react-native";

const styles = StyleSheet.create({

  container:{
    flex:1,
    justifyContent:"center",
    padding:20
  },

  title:{
    fontSize:24,
    textAlign:"center",
    marginBottom:20
  },

  welcome:{
    fontSize:18,
    textAlign:"center",
    marginBottom:20
  },

  input:{
    borderWidth:1,
    padding:10,
    marginBottom:10
  },

  button:{
    backgroundColor:"#2F80ED",
    padding:12,
    alignItems:"center",
    marginTop:10
  },

  buttonText:{
    color:"#FFF"
  },

  error:{
    color:"red",
    textAlign:"center",
    marginTop:10
  }

});

export default styles;
```

---

# Lesson Outcome

After completing this lesson students understand:

* What **Stack Navigation** is
* How screens are added to a stack
* How **Back navigation** works
* How to navigate between screens
* How to extend an existing app with new pages
