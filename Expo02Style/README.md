# Expo02Style 🎨

## Styling in React Native

In this lesson we learn how to apply styles in **React Native mobile apps**.

### Topics Covered

* Inline Styling
* StyleSheet Styling
* Global Styles (`styles.ts`)
* Theme File (`theme.ts`)
* Basic Flexbox Layout
* Organizing the project using a **src folder**

---

# Reset the Project

First reset the default Expo template.

Run:

```bash
npm run reset-project
```

This removes the example code and gives us a **clean starting point**.

---

# Create `src` Folder and Organize Files

Create a **src folder** and move the project folders inside it.

### Final Project Structure

```
Expo02Style
│
├── src
│   ├── app
│   │   └── App.tsx
│   │
│   ├── assets
│   │   ├── icon.png
│   │   └── splash.png
│   │
│   ├── styles
│   │   └── styles.ts
│   │
│   └── theme
│       └── theme.ts
│
├── package.json
└── README.md
```

This structure keeps the project **clean, organized, and scalable**.

---

# Update App Entry File

Ensure the application loads from `src/app/App.tsx`.

Example entry file:

```javascript
import App from "./src/app/App";

export default App;
```

---

# 1️⃣ Inline Styling

Inline styles are written directly inside the component.

### Example

```tsx
import { View, Text } from "react-native";

export default function App() {
  return (
    <View style={{ flex:1, justifyContent:"center", alignItems:"center" }}>
      <Text style={{ fontSize:24, color:"blue" }}>
        Welcome to ExpenseApp!
      </Text>
    </View>
  );
}
```

### When to Use Inline Styles

Good for:

* Quick testing
* Small components

Not ideal for **large applications**.

---

# 2️⃣ StyleSheet Styling

React Native provides `StyleSheet.create()` to organize styles.

### Example

```tsx
import { View, Text, StyleSheet } from "react-native";

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        Welcome to ExpenseApp!
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({

  container:{
    flex:1,
    justifyContent:"center",
    alignItems:"center"
  },

  title:{
    fontSize:24,
    color:"blue"
  }

});
```

### Benefits

* Cleaner code
* Reusable styles
* Better performance

---

# 3️⃣ Global Styles (`styles.ts`)

In larger applications, styles are stored in a **separate file** so multiple screens can reuse them.

### Create File

```
src/styles/styles.ts
```

### Example Global Styles

```tsx
import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center"
  },
  title: {
    fontSize: 24,
    color: "blue"
  },
  welcome: {
    fontSize: 18,
    color: "gray"
  }
});

export default styles;
```

---

# Using Global Styles in a Screen

To use global styles:

### Step 1

Comment or remove local styles.

### Step 2

Import global styles.

### Step 3

Apply styles in the component.

### Example (`src/app/index.tsx`)

```tsx
import { Text, View } from "react-native";
import styles from "../styles/styles";

export default function Index() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        ExpenseApp
      </Text>

      <Text style={styles.welcome}>
        Welcome to ExpenseApp!
      </Text>
    </View>
  );
}
```

---

# 4️⃣ Theme File (`theme.ts`)

A **theme file** stores common design values such as:

* Colors
* Font sizes
* Spacing

### Create File

```
src/theme/theme.ts
```

### Example

```ts
export const theme = {

  colors:{
    primary:"#2F80ED",
    background:"#FFFFFF",
    text:"#333"
  },

  fontSize:{
    small:14,
    medium:18,
    large:24
  }

};
```

---

# How Theme Is Applied in the App

React Native **does not automatically apply a theme through configuration**.

Instead, the theme values are imported and used in styles.

### Flow

```
theme.ts
   │
   ▼
styles.ts
   │
   ▼
App.tsx / Components
   │
   ▼
Mobile Screen
```

If you want to change the **primary color**, update it once in `theme.ts`.

---

# Understanding Flexbox Layout

React Native uses **Flexbox** to position UI elements.

### Important Flexbox Properties

| Property       | Purpose                      |
| -------------- | ---------------------------- |
| flex           | Takes available screen space |
| justifyContent | Vertical alignment           |
| alignItems     | Horizontal alignment         |

---

# flex:1

```
flex:1
```

This means the container takes **the full screen space**.

---

# justifyContent

Controls **vertical alignment** of elements.

Example:

```
justifyContent:"center"
```

Result:

```
Top

   Centered Content

Bottom
```

Other values:

```
flex-start
center
flex-end
space-between
space-around
```

---

# alignItems

Controls **horizontal alignment**.

Example:

```
alignItems:"center"
```

Result:

```
Left     Center     Right
```

Other values:

```
flex-start
center
flex-end
stretch
```

---

# Example Layout

```tsx
<View
 style={{
   flex:1,
   justifyContent:"center",
   alignItems:"center"
 }}
>
```

### Result

```
Screen
┌────────────────────┐
│                    │
│                    │
│   Welcome Text     │
│     (Centered)     │
│                    │
│                    │
└────────────────────┘
```

The text is **centered both vertically and horizontally**.

---

# Final App.tsx

`src/app/App.tsx`

```tsx
import { View, Text } from "react-native";
import styles from "../styles/styles";

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        Welcome to ExpenseApp!
      </Text>
    </View>
  );
}
```

---

# Result

The app screen displays:

```
Welcome to ExpenseApp!
```

With:

* centered layout
* large font
* clean style structure

---

# Lesson Outcome

After completing this lesson students understand:

* Inline styling
* StyleSheet styling
* Global styles
* Theme usage
* Flexbox layout basics
* Organizing a React Native project using **src folder**
