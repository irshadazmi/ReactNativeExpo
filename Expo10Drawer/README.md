# Expo10Drawer 📂

# Drawer Navigation in React Native (ExpenseApp)

In the previous lesson (**Expo09Tabs**) we created **Bottom Tab Navigation**.

```
Dashboard   Transactions   Budget
```

Large mobile apps also provide a **side navigation menu** called a **Drawer**.

Examples:

* Gmail
* Facebook
* Banking Apps

---

# What is Drawer Navigation?

Drawer Navigation creates a **sidebar menu** that slides from the left.

Example:

```
☰ Menu

Home
Insights
Help
Settings
About
Logout
```

Users can open the menu by:

* Swiping from the left
* Pressing the **menu icon**

---

# Topics Covered

This lesson introduces:

* Drawer Navigation
* Combining **Drawer + Tabs**
* Additional menu pages
* Header customization
* Logout functionality

---

# Install Drawer Dependencies

Run:

```bash
npx expo install @react-navigation/drawer react-native-gesture-handler react-native-reanimated
```

---

# Enable Reanimated Plugin

Open:

```
babel.config.js
```

Ensure this exists:

```javascript
module.exports = function(api) {
  api.cache(true);
  return {
    presets: ['babel-preset-expo'],
    plugins: ['react-native-reanimated/plugin'],
  };
};
```

Restart Expo:

```bash
npx expo start -c
```

---

# Navigation Architecture

```
Login
  ↓
Drawer Navigation
   │
   ├── Tabs
   │     ├── Dashboard
   │     ├── Transactions
   │     └── Budget
   │
   ├── Insights
   ├── Help
   ├── Settings
   └── About
```

---

# Folder Structure

```
Expo10Drawer
│
├── app
│   ├── index.tsx
│   ├── _layout.tsx
│
│   ├── (auth)
│   │   ├── login.tsx
│   │   └── register.tsx
│
│   └── (drawer)
│       ├── _layout.tsx
│
│       ├── (tabs)
│       │   ├── _layout.tsx
│       │   ├── dashboard.tsx
│       │   ├── transactions.tsx
│       │   └── budget.tsx
│
│       ├── insights.tsx
│       ├── help.tsx
│       ├── settings.tsx
│       └── about.tsx
│
├── styles
│   └── styles.ts
│
├── assets
│   └── expense-logo.png
│
├── ui
│   └── icon-symbol.tsx
```

---

# Root Layout (No Header)

`app/_layout.tsx`

This removes the **unwanted global header**.

```tsx
import { Slot } from "expo-router";

export default function RootLayout() {
  return <Slot />;
}
```

Now **login pages show no header**.

---

# App Start Page

`app/index.tsx`

```tsx
import { Redirect } from "expo-router";

export default function Index() {
  return <Redirect href="/login" />;
}
```

---

# Drawer Layout

`app/(drawer)/_layout.tsx`

This creates the **Drawer menu** and adds the **Logout button in the header**.

```tsx
import { Drawer } from "expo-router/drawer";
import { Pressable, Text } from "react-native";
import { useRouter } from "expo-router";

export default function DrawerLayout() {

  const router = useRouter();

  const logout = () => {
    router.replace("/login");
  };

  return (

    <Drawer
      screenOptions={{
        headerRight: () => (
          <Pressable onPress={logout} style={{ marginRight: 15 }}>
            <Text>Logout</Text>
          </Pressable>
        )
      }}
    >

      <Drawer.Screen
        name="(tabs)"
        options={{ title: "Dashboard" }}
      />

      <Drawer.Screen
        name="insights"
        options={{ title: "Insights" }}
      />

      <Drawer.Screen
        name="help"
        options={{ title: "Help" }}
      />

      <Drawer.Screen
        name="settings"
        options={{ title: "Settings" }}
      />

      <Drawer.Screen
        name="about"
        options={{ title: "About" }}
      />

    </Drawer>

  );

}
```

---

# Tabs Layout

`app/(drawer)/(tabs)/_layout.tsx`

```tsx
import { Tabs } from "expo-router";
import { IconSymbol } from "../../../components/ui/icon-symbol";

export default function TabLayout() {

  return (

    <Tabs screenOptions={{ headerShown: false }}>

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

The option:

```
headerShown: false
```

removes the **extra header above tabs**.

---

# Insights Page

`app/(drawer)/insights.tsx`

```tsx
import { View, Text } from "react-native";
import styles from "../../styles/styles";

export default function Insights() {

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Insights</Text>
      <Text>Expense analytics will appear here.</Text>
    </View>
  );

}
```

---

# Help Page

`app/(drawer)/help.tsx`

```tsx
import { View, Text } from "react-native";
import styles from "../../styles/styles";

export default function Help() {

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Help</Text>
      <Text>Help and support information.</Text>
    </View>
  );

}
```

---

# Settings Page

`app/(drawer)/settings.tsx`

```tsx
import { View, Text } from "react-native";
import styles from "../../styles/styles";

export default function Settings() {

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Settings</Text>
    </View>
  );

}
```

---

# About Page

`app/(drawer)/about.tsx`

```tsx
import { View, Text } from "react-native";
import styles from "../../styles/styles";

export default function About() {

  return (
    <View style={styles.container}>
      <Text style={styles.title}>About</Text>
      <Text>ExpenseApp Version 1.0</Text>
    </View>
  );

}
```

---

# Final UI Result

Login screen:

```
ExpenseApp Login
(no header)
```

After login:

```
☰ Home                       Logout
-------------------------------------
Dashboard Screen
```

Drawer menu:

```
☰ Menu

Home
Insights
Help
Settings
About
Logout
