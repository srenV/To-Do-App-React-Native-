#  React Native Todo App

A modern Todo app for iOS and Android, built with **Expo**, **React Native**, and **Tailwind‑style classes (NativeWind)**. Manage tasks with a clean mobile UI, smart filters, and smooth animations.

This project is a port of my [web app](https://github.com/srenV/To-Do-App-React-) to get familiar with **React Native** and **mobile builds**.

##  Features

-  **Create Tasks** - Add new todos with simple input
-  **Check Tasks** - Mark completed todos
-  **Soft Delete** - Restore deleted items
-  **Smart Filters** - Filter by “All”, “Done”, and “Deleted”
-  **Smooth Animations** - Fluid transitions with Reanimated
-  **Mobile‑First UI** - Optimized for iOS & Android

##  Tech Stack

- **Expo**
- **React Native**
- **NativeWind** (Tailwind utility classes)
- **React Native Reanimated**
- **Lucide React Native**

## Installation (Android)

Download the APK here:
[APK Download (v1.0.0)](https://expo.dev/accounts/srenv/projects/TODO/builds/2198254e-f5b0-4f4f-a070-747dd7645b45)

##  Installation

1. Clone the repository:

```bash
git clone <repo-url>
cd TODO
```

2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npx expo start
```

##  Usage

1. **Add Todo** - Enter text and tap the plus button
2. **Complete Todo** - Tap the badge icon
3. **Delete Todo** - Tap the trash icon
4. **Filter** - Use the dropdown menu

##  Project Structure

```
app/
├── index.jsx        
├── _layout.jsx        
└── layout/
	├── Main.jsx      
	└── Header.jsx   
components/
├── Form.jsx      
└── ListItem.jsx 
context/
└── TodoContext.jsx  
```

##  State Management

The app uses React Context for centralized state:

- **TodoProvider** - Provides todos and actions
- **useTodoContext** - Hook to access data in components

---

## Links

- [GitHub](https://github.com/srenV)
- [LinkedIn](https://www.linkedin.com/in/soren-timo-voigt/)
- [Portfolio](https://srenv.vercel.app/)

## Legal

See [Impressum](https://srenv.vercel.app/impressum) and [Privacy Policy](https://srenv.vercel.app/legal)

---

Created with ❤️ by Soeren Timo Voigt
