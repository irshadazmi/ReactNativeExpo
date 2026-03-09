# Expo04Events 🔔

# Handling Events in React Native

In mobile applications, an **event** happens when a user interacts with the screen.

Examples of events:

* Pressing a button
* Typing in a text box
* Scrolling a list
* Selecting an item

React Native uses **event handlers** to respond to these interactions.

---

# Common Events in React Native

| Event             | Description                         |
| ----------------- | ----------------------------------- |
| `onPress`         | Triggered when a button is pressed  |
| `onChangeText`    | Triggered when text input changes   |
| `onSubmitEditing` | Triggered when user finishes typing |

In this lesson we focus on **`onPress`**.

---

# Example UI (ExpenseApp)

We will build a simple interaction.

```
ExpenseApp
----------------

[ Add Expense ]

Tap the button to see the result
```

When the button is pressed, a message will appear on the screen.

---

# Sample Code

```tsx
import { Button, Text, TextInput, View } from "react-native";
import Header from "../components/Header";
import styles from "../styles/styles";

export default function Index() {
  const handlePress = () => {
    console.log("Expense Added!");
  };

  return (
    <View style={styles.container}>
      <Header />
      <Text style={styles.welcome}>Welcome to ExpenseApp!</Text>
      <Text style={styles.separator} />
      <TextInput placeholder="Expense Amount" style={styles.textInput} />
      <Button title="Add Expense" onPress={handlePress} />
    </View>
  );
}
```

---

# What Happens When the Button is Pressed?

```
User presses button
        │
        ▼
onPress event triggered
        │
        ▼
handlePress() function runs
        │
        ▼
Message printed in console
```

You can see the result in the **Expo console or terminal**.

---

# What is an Event Handler?

An **event handler** is a function that runs when an event occurs.

Example:

```javascript
const handlePress = () => {
  console.log("Expense Added!");
};
```

Here:

* `handlePress` is the **event handler**
* It runs when the **button is pressed**

---

# What is an Arrow Function?

Arrow functions are a shorter way to write functions in JavaScript.

### Normal Function

```javascript
function handlePress() {
  console.log("Pressed");
}
```

### Arrow Function

```javascript
const handlePress = () => {
  console.log("Pressed");
};
```

Arrow functions are commonly used in **React and React Native**.

---

# Using Arrow Function Directly

Instead of defining a separate function, we can write it directly inside `onPress`.

Example:

```tsx
<Button
 title="Add Expense"
 onPress={() => console.log("Expense Added!")}
/>
```

However, using a **separate function like `handlePress`** makes the code easier to read.

---

# Event Flow in React Native

```
User Interaction
       │
       ▼
Event Triggered
       │
       ▼
Event Handler Function
       │
       ▼
Action Performed
```

Example action:

```
Console message
Navigation
API call
State update
```

---

# Why Events Are Important

Events allow apps to respond to user actions.

Examples in real apps:

```
Login button pressed
Add Expense button pressed
Submit form
Open menu
```

Without events, apps would be **static and not interactive**.

---

# Lesson Outcome

After completing this lesson students understand:

* What an **event** is
* How **onPress** works
* What an **event handler** is
* What **arrow functions** are
* How mobile apps respond to **user interaction**
