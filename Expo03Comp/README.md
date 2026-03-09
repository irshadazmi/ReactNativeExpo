# Expo03Comp 🧱

# Components in React Native

React and React Native use a **Component-Based Architecture**.

Instead of writing one large program, we build the UI using **small reusable components**.

Example idea:

```
ExpenseApp Screen
      │
      ├── Header Component
      ├── Input Component
      └── Button Component
```

Each part of the UI is a **component**.

---

# Types of Components

There are two types of components in React Native.

| Type                | Description              | Example                       |
| ------------------- | ------------------------ | ----------------------------- |
| Built-in Components | Provided by React Native | View, Text, TextInput, Button |
| Custom Components   | Created by developers    | Header, ExpenseInput          |

---

# Built-in Components

React Native provides many ready-to-use components.

| Component | Purpose                              |
| --------- | ------------------------------------ |
| View      | Container (similar to `div` in HTML) |
| Text      | Display text                         |
| TextInput | Input field                          |
| Button    | Trigger an action                    |

---

# Example: ExpenseApp UI

We will build a simple screen:

```
ExpenseApp
----------------

[ Enter expense ]

[ Add Expense ]
```

This uses **built-in components** and a **custom component**.

---

# Project Structure

```
Expo03Comp
│
├── src
│   ├── app
│   │   └── App.tsx
│   │
│   └── components
│       └── Header.tsx
│
└── assets
```

---

# Custom Component Example

Create a reusable **Header component**.

### src/components/Header.tsx

```tsx
import React from 'react'
import { Text } from 'react-native'
import styles from '../styles/styles'

function Header() {
	return (
		<Text style={styles.title}>Header</Text>
	)
}

export default Header
```

This component can now be reused in many screens.

---

# Main App Using Components

### src/app/App.tsx

```tsx
import { Button, Text, TextInput, View } from "react-native";
import Header from "../components/Header";
import styles from "../styles/styles";

export default function Index() {
  return (
    <View style={styles.container}>
      <Header />
      <Text style={styles.welcome}>Welcome to ExpenseApp!</Text>
      <Text style={styles.separator} />
      <TextInput placeholder="Expense Amount" style={styles.textInput} />
      <Button title="Add Expense" />
    </View>
  );
}
```

---

# How Components Work Together

```
App Component
      │
      ▼
 ┌───────────────┐
 │   Header      │
 └───────────────┘
      │
      ▼
 ┌───────────────┐
 │   TextInput   │
 └───────────────┘
      │
      ▼
 ┌───────────────┐
 │    Button     │
 └───────────────┘
```

React combines small components to build a **complete screen**.

---

# Why Component-Based Architecture?

Benefits:

✔ Reusable code
✔ Easier maintenance
✔ Better organization
✔ Faster development

Example:

```
Header component
```

can be reused in:

```
Home Screen
Expense Screen
Profile Screen
```

---

# Lesson Outcome

After completing this lesson students understand:

* What a **component** is
* Built-in React Native components
* Custom components
* Component-based architecture
* How components build a screen
