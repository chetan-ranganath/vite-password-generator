# Secure Password Generator

A password generator built with React and TypeScript. Uses the Web Crypto API for secure random generation.

![React](https://img.shields.io/badge/React-19.1-blue?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.8-blue?logo=typescript)
![Vite](https://img.shields.io/badge/Vite-7.3-purple?logo=vite)
![License](https://img.shields.io/badge/License-MIT-green)

## Features

- Cryptographically secure random generation via `crypto.getRandomValues()`
- Light and dark themes with system preference detection
- Copy to clipboard
- Show/hide password toggle
- Configurable length (8-16 characters)
- Optional numbers, special characters, and mixed case

## Getting Started

Requires Node.js 18+ and npm.

```bash
git clone https://github.com/chetan-ranganath/password-generator.git
cd password-generator
npm install
npm run dev
```

Open `http://localhost:5173` in your browser.

## Building

```bash
npm run build
```

Output goes to `dist/`. Preview with `npm run preview`.

## Project Structure

```
src/
├── hooks/
│   ├── usePassword.ts    # password state and generation
│   └── useTheme.ts       # theme toggle logic
├── utils/
│   └── passwordGenerator.ts  # generation algorithm
├── App.tsx
├── App.css
├── index.css             # theme variables
└── main.tsx
```

## How It Works

The generator builds a character pool based on selected options, then:

1. Guarantees at least one character from each enabled category
2. Fills remaining slots with secure random selections
3. Shuffles the result using Fisher-Yates

```typescript
import { generatePassword } from "./utils/passwordGenerator";

const password = generatePassword({
  length: 16,
  includeNumbers: true,
  includeSpecial: true,
  includeMixed: true,
});
```

## Theming

Theme preference is saved to localStorage and respects `prefers-color-scheme` on first load.

To customize colors, edit the CSS variables in `src/index.css`:

```css
:root {
  --bg-primary: #ffffff;
  --accent-color: #475569;
}

[data-theme="dark"] {
  --bg-primary: #0f1115;
  --accent-color: #94a3b8;
}
```

## Scripts

| Script            | Description      |
| ----------------- | ---------------- |
| `npm run dev`     | Start dev server |
| `npm run build`   | Production build |
| `npm run preview` | Preview build    |
| `npm run lint`    | Run ESLint       |

## Security

Uses the Web Crypto API, which provides OS-level cryptographic randomness. Suitable for generating passwords and tokens.

Store passwords in a password manager, don't reuse them, and enable 2FA where possible.

## Author

[Chetan Ranganath](https://github.com/chetan-ranganath)

## License

MIT. See [LICENSE](LICENSE).
