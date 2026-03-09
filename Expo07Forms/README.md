# Expo07Forms 📝

# Forms in React Native (Login Form)

In this lesson we build our **first complete form** in React Native.

A form allows users to **enter information and submit it**.

Example Login Screen:

```
ExpenseApp Login
--------------------

Username: [________]

Password: [________]

[ Login ]

Invalid username or password
```

If the login is correct → the user is redirected to the **Dashboard page**.

---

# Topics Covered

This lesson introduces:

* TextInput fields
* Controlled Components
* Basic form validation
* Pressable button
* Navigation using **Expo Router**
* Folder-based routing
* KeyboardAvoidingView
* Image component

---

# Create Project

```bash
npx create-expo-app Expo07Forms
cd Expo07Forms
npx expo start
```

---

# Project Folder Structure

This project uses **Expo Router**, where files automatically become pages.

```
Expo07Forms
│
├── app
│   ├── index.tsx
│   ├── _layout.tsx
│
│   ├── (auth)
│   │   ├── login.tsx
│   │   ├── register.tsx
│   │   └── _layout.tsx
│
│   └── (dashboard)
│       ├── index.tsx
│       └── _layout.tsx
│
├── assets
│   └── expense-logo.png
│
├── styles
│   └── styles.ts
│
└── package.json
```

---

# How Expo Router Works

Expo Router automatically converts **files into routes**.

Example:

```
app/(auth)/login.tsx
```

Route:

```
/login
```

```
app/(dashboard)/index.tsx
```

Route:

```
/dashboard
```

Navigation example:

```javascript
router.push("/(dashboard)")
```

---

# Root Layout

`app/_layout.tsx`

This file renders the active page using **Slot**.

```tsx
import { Slot } from "expo-router";

export default function RootLayout() {
  return <Slot />;
}
```

`Slot` simply renders the **current page inside the layout**.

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

# Auth Layout

`app/(auth)/_layout.tsx`

This layout wraps all authentication pages.

```tsx
import { Slot } from "expo-router";

export default function AuthLayout() {
  return <Slot />;
}
```

---

# Login Page

`app/(auth)/login.tsx`

This page contains the **login form**.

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
      router.push("/(dashboard)");
    } else {
      setError("Invalid username or password");
    }

  };

  return (

    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior="padding"
    >

      <View style={styles.container}>

        <Image
          source={require("../../assets/expense-logo.png")}
          style={{ width: "100%", height: 150 }}
          resizeMode="contain"
        />

        <Text style={styles.title}> ExpenseApp Login </Text>

        <TextInput style={styles.input}
          placeholder="Username" value={username}
          onChangeText={setUsername}
        />

        <TextInput style={styles.input}
          placeholder="Password" secureTextEntry
          value={password} onChangeText={setPassword}
        />

        <Pressable
          style={styles.button}
          onPress={handleLogin}
        >
          <Text style={styles.buttonText}>
            Login
          </Text>
        </Pressable>

        {error !== "" && (
          <Text style={styles.error}>
            {error}
          </Text>
        )}

      </View>

    </KeyboardAvoidingView>

  );
}
```

---

# React Native Components Used

## KeyboardAvoidingView

When a user types in an input field, the **mobile keyboard appears**.

Sometimes the keyboard hides the input fields.

Example problem:

```
Username input
Password input
Keyboard appears
Password field hidden
```

`KeyboardAvoidingView` automatically **moves the screen upward** so the input fields remain visible.

Example:

```tsx
<KeyboardAvoidingView
 style={{ flex:1 }}
 behavior="padding"
>
```

This ensures the form **stays visible while typing**.

---

## Image Component

The **Image component** is used to display images in React Native apps.

Example:

```tsx
<Image
 source={require("../../assets/expense-logo.png")}
 style={{ width:100, height:100 }}
/>
```

Properties used:

| Property   | Purpose                     |
| ---------- | --------------------------- |
| source     | Path of the image           |
| style      | Width and height            |
| resizeMode | Controls how the image fits |

---

# Register Page

`app/(auth)/register.tsx`

This page is a placeholder for future lessons.

```tsx
import { View, Text } from "react-native";
import styles from "../../styles/styles";

export default function Register() {

  return (

    <View style={styles.container}>
      <Text style={styles.title}>
        Register Page
      </Text>
    </View>

  );
}
```

---

# Dashboard Page

`app/(dashboard)/index.tsx`

After successful login, the user lands here.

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

# Dashboard Layout

`app/(dashboard)/_layout.tsx`

```tsx
import { Slot } from "expo-router";

export default function DashboardLayout() {
  return <Slot />;
}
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
    alignItems:"center"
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

# Login Flow

```
User enters username + password
        │
        ▼
Login button pressed
        │
        ▼
handleLogin() runs
        │
        ▼
Check credentials
        │
   ┌────┴─────┐
   │          │
 Valid      Invalid
   │          │
   ▼          ▼
Dashboard   Error Message
```

---

# Current Login Credentials

For now, the login uses **hardcoded values**.

```
Username: admin
Password: 1234
```

Later this will be replaced by a **FastAPI Login API**.

Example:

```
POST /login
```

---

# Lesson Outcome

After completing this lesson students understand:

* How to build a **Login Form**
* How to use **TextInput**
* Controlled components
* Basic form validation
* Showing error messages
* Navigation between pages
* Folder-based routing in Expo Router
* KeyboardAvoidingView usage
* Displaying images in React Native

