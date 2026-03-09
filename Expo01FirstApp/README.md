# Expo01FirstApp 🚀

## Your First React Native App with Expo

Welcome to your **first mobile application using React Native and Expo**.

In this lesson you will learn:

* Difference between **Web Apps and Mobile Apps**
* Mobile app types
* React Native + Expo basics
* Creating your **first Expo project**
* Understanding **project structure**
* Using **View and Text components**

---

# 🌐 Web App vs 📱 Mobile App

Before learning mobile apps, let's understand how **Web Applications** differ from **Mobile Applications**.

## Web Application Architecture

```
User Browser
     │
     ▼
HTML + CSS + JavaScript
     │
     ▼
Web Server (Node / PHP / Python)
     │
     ▼
Database
```

Example:

```
www.amazon.com
www.google.com
```

Web apps run inside a **browser**.

---

## Mobile Application Architecture

```
Mobile App (React Native)
        │
        ▼
Mobile OS (Android / iOS)
        │
        ▼
Backend API Server
        │
        ▼
Database
```

Examples:

```
Uber
WhatsApp
Instagram
```

Mobile apps run **directly on the phone**.

---

# 📱 Types of Mobile Apps

| Type           | Example       | Description                       |
| -------------- | ------------- | --------------------------------- |
| Native         | Kotlin, Swift | Separate apps for Android & iOS   |
| Hybrid         | Ionic         | Web app inside mobile container   |
| Cross-Platform | React Native  | Single codebase for Android & iOS |

👉 In this course we use **React Native (Cross-Platform)**.

---

# ⚛ React Native + Expo

### React Native

React Native allows developers to build **mobile apps using JavaScript and React concepts**.

Example components:

```
View
Text
TextInput
Button
```

---

### Expo

Expo is a **toolchain that simplifies React Native development**.

Advantages:

* Easy setup
* No Android Studio / Xcode needed initially
* Live reload
* Works with **Expo Go mobile app**

---

# 🛠 Create Your First Expo App

Open terminal and run:

```bash
npx create-expo-app Expo01FirstApp
```

Go to project folder:

```bash
cd Expo01FirstApp
```

Start the development server:

```bash
npx expo start
```

Then scan QR code using **Expo Go app**.

---

# 📂 Project Structure

After creating the project, you will see something like this:

```
Expo01FirstApp
│
├── App.tsx
├── assets
│   ├── icon.png
│   ├── splash.png
│
├── package.json
├── node_modules
└── README.md
```

---

# 📁 Folder Explanation

### App.tsx

Main entry point of the application.

```
App.tsx
   │
   ▼
React Native Components
   │
   ▼
Mobile Screen
```

---

### assets

Contains images and icons.

```
assets
 ├── icon.png
 ├── splash.png
```

Used for:

* App icon
* Splash screen
* Images

---

### package.json

Contains project dependencies.

Example:

```
react
react-native
expo
```

Also contains scripts like:

```
npm start
npm run android
npm run web
```

---

### node_modules

Contains installed libraries.

```
node_modules
   ├── react
   ├── react-native
   ├── expo
```

This folder is automatically created by **npm install**.

---

# 🧱 Your First React Native Components

In this app we used two components.

| Component | Purpose                      |
| --------- | ---------------------------- |
| View      | Container (like div in HTML) |
| Text      | Display text                 |

Example:

```tsx
<View>
  <Text>Hello</Text>
</View>
```

---

# 🔄 Reset the Default Project

Expo provides a script to reset the default template.

Run:

```bash
npm run reset-project
```

This removes example code and creates a **clean project**.

---

# 🧑‍💻 Update App.tsx

Now modify `App.tsx`.

Change the text to:

```tsx
import { View, Text } from "react-native";

export default function App() {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center"
      }}
    >
      <Text style={{ fontSize: 24 }}>
        Welcome to ExpenseApp!
      </Text>
    </View>
  );
}
```

Run again and you will see:

```
Welcome to ExpenseApp!
```

on your mobile screen.

---

# 📦 Expo CLI Commands

| Command                     | Purpose                  |
| --------------------------- | ------------------------ |
| npx create-expo-app AppName | Create new Expo project  |
| npx expo start              | Start development server |
| npm install package         | Install dependency       |
| npm run reset-project       | Reset default template   |

---

# 🗂 Git Basics

Initialize git repository:

```bash
git init
```

Add files:

```bash
git add .
```

Commit changes:

```bash
git commit -m "First Expo App"
```

Push to GitHub:

```bash
git push origin main
```

---

# 🎯 Outcome of This Lesson

After completing this unit you will understand:

✔ Difference between **Web Apps and Mobile Apps**
✔ Types of **Mobile Applications**
✔ What **React Native + Expo** is
✔ How to **create an Expo project**
✔ Basic **project structure**
✔ First **React Native components**
