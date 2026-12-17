# 🧮 Calculator Pro

A modern, responsive calculator built with React, TypeScript, and Tailwind CSS. Calculator Pro provides essential mathematical operations, three customizable themes, keyboard support, and calculation history.

## ✨ Features

- ➕ Basic arithmetic operations (Addition, Subtraction, Multiplication, Division)
- 🔢 Decimal calculations
- 📊 Percentage calculations
- ➖ Positive/Negative number toggle
- ⌫ Delete and Reset functionality
- 🎨 Three customizable themes
- ⌨️ Keyboard support
- 📜 Calculation history
- 💾 History saved using Local Storage
- 📱 Responsive design for mobile and desktop
- ⚠️ Division-by-zero error handling

## 🛠️ Built With

- React 19
- TypeScript
- Tailwind CSS v4
- Vite
- React Context API
- Browser Local Storage

## 🎨 Themes

Calculator Pro includes three visual themes:

- **Theme 1:** Dark Blue
- **Theme 2:** Light
- **Theme 3:** Dark Purple

## ⌨️ Keyboard Shortcuts

| Key       | Action         |
| --------- | -------------- |
| 0–9       | Enter numbers  |
| +         | Addition       |
| -         | Subtraction    |
| \*        | Multiplication |
| /         | Division       |
| Enter     | Calculate      |
| Backspace | Delete         |
| Escape    | Reset          |
| %         | Percentage     |

## 🚀 Getting Started

Clone the repository:

```bash
git clone YOUR_REPOSITORY_URL
```

Navigate to the project:

```bash
cd calculator-app-main
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

## 📂 Project Structure

```text
src/
├── components/
│   ├── Calculator.tsx
│   ├── Display.tsx
│   ├── Keypad.tsx
│   ├── History.tsx
│   └── ThemeSwitcher.tsx
│
├── context/
│   ├── CalculatorContext.ts
│   └── CalculatorProvider.tsx
│
├── App.tsx
├── index.css
└── main.tsx
```

## 📚 What I Learned

- Managing global state using React Context API.
- Creating reusable React components.
- Working with TypeScript types.
- Implementing custom themes with CSS.
- Handling keyboard events in React.
- Using Local Storage to persist application data.
- Building responsive interfaces with Tailwind CSS.

## 👩‍💻 Author

**Nebiyat Hawi**

GitHub: [@nebiyathawi-cell](https://github.com/nebiyathawi-cell)

## 🙏 Acknowledgements

Inspired by the [Frontend Mentor Calculator App Challenge](https://www.frontendmentor.io/challenges/calculator-app-9lteq5N29).
