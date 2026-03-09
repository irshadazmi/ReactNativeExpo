# Expo05States 🔄

# State Management in React Native

In React and React Native, **state** is used to store data that can change during the app's execution.

State allows the **UI to update automatically when data changes**.

Example:

```text
User presses button
        │
        ▼
State changes
        │
        ▼
UI updates automatically
```

---

# What is State?

State is the **memory of a component**.

It stores values that may change while the app is running.

Examples of state in mobile apps:

* Login status
* Form input values
* Number of items in cart
* Messages displayed on screen

---

# State Management

Managing how data changes and updates the UI is called **State Management**.

There are two main types of state management.

| Type         | Description                   | Example        |
| ------------ | ----------------------------- | -------------- |
| Local State  | Managed inside a component    | useState       |
| Global State | Shared across many components | Context, Redux |

In this lesson we focus on **Local State using `useState`**.

Later lessons will introduce **other hooks and centralized state management**.

---

# What is a Hook?

A **Hook** is a special function in React that lets components use additional features such as state and lifecycle behavior.

Hooks were introduced in **React 16.8**.

Examples of common React hooks:

| Hook       | Purpose                      |
| ---------- | ---------------------------- |
| useState   | Manage component state       |
| useEffect  | Handle lifecycle events      |
| useContext | Share data across components |

In this lesson we use **useState**.

---

# useState Hook

`useState` allows a component to **store and update data**.

Syntax:

```javascript
const [state, setState] = useState(initialValue);
```

Example:

```javascript
const [message, setMessage] = useState("Welcome to ExpenseApp!");
```

Here:

* `message` → current value of state
* `setMessage` → function to update the state
* `"Welcome to ExpenseApp!"` → initial value

---

# Example UI (ExpenseApp)

```
ExpenseApp
----------------

Welcome to ExpenseApp!

[ Change Message ]
```

When the button is pressed, the message will change.

---

# Sample Code

```tsx
import { View, Text, Button } from "react-native";
import { useState } from "react";
import styles from "../styles/styles";
import Header from "../components/Header";

export default function App() {

  const [message, setMessage] = useState("Hello World!");

  return (
    <View style={styles.container}>
      <Header />
      <Text style={styles.welcome}>
        {message}
      </Text>
      <Text style={styles.separator} />
      <Button 
        title="Change Message"
        onPress={() => setMessage("Welcome to ExpenseApp!")}
      />
    </View>
  );
}
```

---

# How useState Works

```
Initial State
   │
   ▼
Welcome to ExpenseApp!
   │
User presses button
   │
   ▼
setMessage("Welcome to ExpenseApp!")
   │
   ▼
State Updated
   │
   ▼
UI Re-rendered
```

React automatically **re-renders the component when state changes**.

---

# Controlled Components

A **controlled component** is a component whose value is controlled by state.

Example:

```tsx
<TextInput
 value={expense}
 onChangeText={setExpense}
/>
```

Here:

* `expense` is stored in state
* `setExpense` updates the state when user types

We will build more examples of **controlled components in forms later**.

---

# Why State is Important

Without state:

```text
UI is static
```

With state:

```text
UI becomes dynamic
```

Examples:

* Showing messages
* Updating form inputs
* Displaying API results
* Managing login status

---

# State Flow in React Native

```
User Action
      │
      ▼
Event Handler
      │
      ▼
State Updated
      │
      ▼
UI Re-rendered
```

This is the core concept behind **React's dynamic UI**.

---

# Lesson Outcome

After completing this lesson students understand:

* What **state** is
* What **state management** means
* What a **Hook** is
* How **useState** works
* How UI updates when state changes
* Basic idea of **controlled components**
