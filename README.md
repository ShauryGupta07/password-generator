# React Password Generator

A responsive password generator built with React and Tailwind CSS. Users can generate secure passwords with customizable length, optional numbers and special characters, and copy the generated password to the clipboard with a single click.

## 📸 Preview

![Project Preview](./screenshots/preview.png)

## ✨ Features

* 🔐 Generate random passwords
* 📏 Adjustable password length (6–100 characters)
* 🔢 Option to include numbers
* 🔣 Option to include special characters
* 📋 Copy generated password to clipboard
* 📱 Responsive user interface

## 🛠️ Tech Stack

* React
* JavaScript (ES6+)
* Tailwind CSS
* Vite

## 📚 React Concepts Used

* `useState` – Manage application state
* `useEffect` – Generate a new password when options change
* `useCallback` – Memoize functions for better performance
* `useRef` – Access the password input for copying and selection

## 🚀 Installation

1. Clone the repository

```bash
git clone <https://github.com/ShauryGupta07/password-generator.git>
```

2. Navigate to the project folder

```bash
cd <password-generator>
```

3. Install dependencies

```bash
npm install
```

4. Start the development server

```bash
npm run dev
```

## 📖 Learning Outcomes

This project helped me understand:

* React Hooks
* Controlled components
* Clipboard API
* State management
* Event handling
* Memoization with `useCallback`
* Referencing DOM elements using `useRef`
* Styling with Tailwind CSS

## 🔮 Future Improvements

* Ensure generated passwords always contain at least one selected character type (number/special character).
* Add password strength indicator.
* Add password history.
* Add dark/light mode.
* Add password visibility toggle.

## 👨‍💻 Author

**Shaury Gupta**
