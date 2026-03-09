# Expo06Props 📦

# Understanding Props in React Native

In React and React Native, **Props (Properties)** are used to pass data **from one component to another**.

Props allow components to become **reusable and configurable**.

Example idea:

```
Parent Component
       │
       ▼
Child Component (receives props)
```

---

# What are Props?

Props are similar to **function parameters**.

They allow a **parent component** to send data to a **child component**.

Example:

```
<Header title="Welcome to ExpenseApp!" />
```

Here:

* `Header` → component
* `title` → prop
* `"Welcome to ExpenseApp!"` → value passed from parent

---

# Parent → Child Communication

Props always move **in one direction**.

```
Parent Component
        │
        ▼
Child Component
```

Example:

```
App.tsx  →  Header.tsx
```

The parent sends data and the child receives it.

This is called **One-Way Data Flow**.

---

# Example UI (ExpenseApp)

```
ExpenseApp
----------------

Welcome to ExpenseApp!
```

The text will be passed using **props**.

---

# Header Component (Child)

### `Header.tsx`

```tsx
import React from 'react'
import { Text } from 'react-native'
import styles from '../styles/styles'

function Header({title}: {title: string}) {
	return (
		<Text style={styles.title}>{title}</Text>
	)
}

export default Header
```

Explanation:

* `title` is received as a **prop**
* It is displayed inside the `Text` component

---

# App Component (Parent)

### `App.tsx`

```tsx
import { Text, View } from "react-native";
import styles from "../styles/styles";
import { Header } from "@react-navigation/elements";

export default function Index() {
  return (
    <View style={styles.container}>
      <Header title="ExpenseApp" />
      <Text style={styles.welcome}>
        Welcome to ExpenseApp!
      </Text>
    </View>
  );
}
```

Here:

* `App` is the **parent component**
* `Header` is the **child component**
* `title` is passed as a **prop**

---

# How Props Work

```
App Component
     │
     ▼
<Header title="Welcome to ExpenseApp!" />
     │
     ▼
Header receives "title"
     │
     ▼
Displayed on screen
```

---

# Why Props are Important

Props help us create **reusable components**.

Example:

```
<Header title="ExpenseApp" />
<Header title="Add Expense" />
<Header title="Transaction List" />
```

Same component, **different data**.

Benefits:

✔ Reusable UI
✔ Clean code
✔ Better organization

---

# Props Example with Multiple Values

Example:

```tsx
<Header title="ExpenseApp" subtitle="Track your expenses" />
```

Props allow components to be **customized easily**.

---

# Limitation of Props

Props only allow **parent → child communication**.

Example:

```
App → Header → Button
```

If a deeply nested component needs data, passing props repeatedly can become difficult.

This problem is called **Prop Drilling**.

Example:

```
App
 │
 └── Screen
       │
       └── Header
             │
             └── Button
```

In larger apps we use **Context API or global state management** to solve this.

---

# Props vs State

| Feature    | Props               | State                    |
| ---------- | ------------------- | ------------------------ |
| Source     | Passed from parent  | Managed inside component |
| Mutability | Read-only           | Can be updated           |
| Purpose    | Configure component | Store changing data      |

---

# Introduction to Refs

**Refs** provide a way to directly access a component or element.

They are used when we want to:

* Focus an input field
* Control animations
* Access component methods

Example:

```tsx
const inputRef = useRef(null);
```

---

# Props vs Refs (Short Comparison)

| Feature | Props                        | Refs                      |
| ------- | ---------------------------- | ------------------------- |
| Purpose | Pass data between components | Access component directly |
| Flow    | Parent → Child               | Direct reference          |
| Usage   | UI configuration             | DOM / component access    |

---

# Simple Ref Example (TextInput)

```tsx
import { useRef } from "react";
import { TextInput, Button, View } from "react-native";

export default function App() {

  const inputRef = useRef(null);

  return (
    <View>

      <TextInput ref={inputRef} placeholder="Enter expense" />

      <Button
        title="Focus Input"
        onPress={() => inputRef.current?.focus()}
      />

    </View>
  );
}
```

Here:

* `ref` points to the `TextInput`
* Button focuses the input field

---

# Lesson Outcome

After completing this lesson students understand:

* What **props** are
* How **parent → child communication** works
* How to create **reusable components**
* Limitations of props
* Basic idea of **refs vs props**
