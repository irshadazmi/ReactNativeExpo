Excellent 👏
Now we are moving from **UI Basics → Real App Architecture**.

Below are **separate README.md contents** for:

* Expo07Forms
* Expo08Stacks
* Expo09Tabs
* Expo10Drawer
* Expo11API
* Expo12Auth
* Expo13Hooks

Each is written as:

* Short concept explanation
* Required CLI commands
* Sample copy-paste code
* ExpenseApp-based examples
* Beginner-friendly explanation

Each is a **separate full Expo app** (do NOT overwrite previous units).

---

# 📁 Expo07Forms/README.md

# Expo07Forms 📝

## Forms in React Native (Expense Input Form)

This lesson covers:

* View
* Text
* TextInput
* Button
* Controlled Components

---

## 🛠 Create Project

```bash
npx create-expo-app Expo07Forms
cd Expo07Forms
npx expo start
```

---

## 🧠 Concept

A Form collects user input.

In React Native:

* TextInput = input field
* Button = submit action
* useState = store input

---

## 🧑‍💻 Sample Code (App.tsx)

```tsx
import { View, Text, TextInput, Button } from "react-native";
import { useState } from "react";

export default function App() {
  const [expense, setExpense] = useState("");

  const handleSubmit = () => {
    alert("Expense Added: " + expense);
    setExpense("");
  };

  return (
    <View style={{ padding: 20 }}>
      <Text style={{ fontSize: 20 }}>Add Expense</Text>

      <TextInput
        placeholder="Enter amount"
        value={expense}
        onChangeText={setExpense}
        style={{ borderWidth: 1, marginVertical: 10, padding: 8 }}
      />

      <Button title="Submit" onPress={handleSubmit} />
    </View>
  );
}
```

---

# 📁 Expo08Stacks/README.md

# Expo08Stacks 🧭

## Stack Navigation (Login → Home)

This lesson covers:

* Stack Navigator
* Screen navigation
* Navigation flow

---

## 🛠 Install Navigation

```bash
npm install @react-navigation/native
npm install @react-navigation/native-stack
```

---

## 🧑‍💻 Sample Code

```tsx
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { View, Text, Button } from "react-native";

const Stack = createNativeStackNavigator();

function HomeScreen({ navigation }) {
  return (
    <View>
      <Text>Home Screen</Text>
      <Button title="Go to Login" onPress={() => navigation.navigate("Login")} />
    </View>
  );
}

function LoginScreen() {
  return (
    <View>
      <Text>Login Screen</Text>
    </View>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="Login" component={LoginScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
```

---

# 📁 Expo09Tabs/README.md

# Expo09Tabs 📑

## Bottom Tab Navigation

Tabs allow switching between main screens.

---

## Install

```bash
npm install @react-navigation/bottom-tabs
```

---

## Sample Code

```tsx
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { NavigationContainer } from "@react-navigation/native";
import { View, Text } from "react-native";

const Tab = createBottomTabNavigator();

function Home() {
  return <Text>Home</Text>;
}

function Transactions() {
  return <Text>Transactions</Text>;
}

export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator>
        <Tab.Screen name="Home" component={Home} />
        <Tab.Screen name="Transactions" component={Transactions} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
```

---

# 📁 Expo10Drawer/README.md

# Expo10Drawer 📂

## Drawer Navigation (Sidebar Menu)

---

## Install

```bash
npm install @react-navigation/drawer
```

---

## Sample Code

```tsx
import { createDrawerNavigator } from "@react-navigation/drawer";
import { NavigationContainer } from "@react-navigation/native";
import { Text } from "react-native";

const Drawer = createDrawerNavigator();

function Home() {
  return <Text>Home Screen</Text>;
}

function Profile() {
  return <Text>Profile Screen</Text>;
}

export default function App() {
  return (
    <NavigationContainer>
      <Drawer.Navigator>
        <Drawer.Screen name="Home" component={Home} />
        <Drawer.Screen name="Profile" component={Profile} />
      </Drawer.Navigator>
    </NavigationContainer>
  );
}
```

---

# 📁 Expo11API/README.md

# Expo11API 🌐

## REST API + Axios + FastAPI Backend

---

## 🧠 REST API Basics

* GET → Fetch data
* POST → Send data
* JSON → Data format

---

## Install Axios

```bash
npm install axios
```

---

## Sample Code (Fetch Transactions)

```tsx
import axios from "axios";
import { useEffect } from "react";
import { Text } from "react-native";

export default function App() {

  useEffect(() => {
    axios.get("http://localhost:8000/transactions")
      .then(res => console.log(res.data))
      .catch(err => console.error(err));
  }, []);

  return <Text>Check Console</Text>;
}
```

---

## 🐘 Backend Setup (Usage Only)

### Install PostgreSQL

Install PGAdmin4

### Run SQL Script

```sql
CREATE TABLE transactions(
  id SERIAL PRIMARY KEY,
  title VARCHAR(100),
  amount INTEGER
);
```

Import sample data via script provided.

---

# 📁 Expo12Auth/README.md

# Expo12Auth 🔐

## Authentication Flow (Login / Register)

---

## Login API Call

```tsx
axios.post("http://localhost:8000/login", {
  username,
  password
})
.then(res => console.log(res.data))
.catch(err => console.error(err));
```

---

## Basic Login Screen

```tsx
<TextInput placeholder="Username" />
<TextInput placeholder="Password" secureTextEntry />
<Button title="Login" onPress={handleLogin} />
```

---

## Flow

Login → Store Token → Navigate to Home

---

# 📁 Expo13Hooks/README.md

# Expo13Hooks ⚙

## Lifecycle Hooks & Context

---

## useEffect

Runs after component loads.

```tsx
useEffect(() => {
  console.log("Component Mounted");
}, []);
```

---

## useContext

Used for global state (Example: Auth User)

```tsx
import { createContext, useContext } from "react";

const UserContext = createContext("");

function Home() {
  const user = useContext(UserContext);
  return <Text>{user}</Text>;
}
```

---

# 🎓 Final Outcome After All Units

Students now understand:

* Forms
* Navigation (Stack, Tabs, Drawer)
* API integration
* Authentication
* Hooks
* Project structure
* Backend basics
* Full Expense Tracker Flow

---

If you want next, I can:

✅ Create complete Expense Tracker Final Project Structure
✅ Create consolidated final project README
✅ Create assessment/lab questions
✅ Create viva questions for university evaluation

Tell me the next step.
