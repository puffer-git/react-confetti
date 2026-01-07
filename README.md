# 🎉 React Confetti Button

A beautiful, customizable React button component with confetti effects! Built with TypeScript, featuring a global confetti instance and MUI-like styling options.

![UI Screenshot](https://arweave.net/xrgZQ_u3VzKjZC4hQkZ2ASO6fhWoPNxII1gZK7QOfAA)

## ✨ Features

- 🎊 **Global Confetti Instance** - Single canvas instance initialized once for optimal performance
- 🎨 **MUI-like API** - Familiar Material-UI style props and customization
- 🎯 **TypeScript Support** - Fully typed with comprehensive type definitions
- 🎪 **Multiple Variants** - `contained`, `outlined`, and `text` button styles
- 🌈 **Color Palette** - 6 built-in colors: `primary`, `secondary`, `success`, `error`, `warning`, `info`
- 📏 **Size Options** - `small`, `medium`, and `large` button sizes
- ⚙️ **Customizable** - Full control over confetti options and button styling
- 🎭 **Prettier Integration** - Consistent code formatting out of the box
- 🚀 **Zero Configuration** - Works out of the box with Create React App

## 📦 Installation

```bash
# Using pnpm (recommended)
pnpm install

# Or using npm
npm install

# Or using yarn
yarn install
```

## 🚀 Getting Started

### 1. Wrap your app with ConfettiProvider

```tsx
import { ConfettiProvider } from './providers/ConfettiContext';
import App from './App';

function Root() {
  return (
    <ConfettiProvider>
      <App />
    </ConfettiProvider>
  );
}
```

### 2. Use ConfettiButton anywhere

```tsx
import ConfettiButton from './components/ConfettiButton';

function MyComponent() {
  return (
    <ConfettiButton variant="contained" color="primary" onClick={() => console.log('Clicked!')}>
      🎉 Click me!
    </ConfettiButton>
  );
}
```

## 📖 Usage Examples

### Basic Usage

```tsx
<ConfettiButton onClick={handleClick}>Click me! 🎊</ConfettiButton>
```

### Different Variants

```tsx
<ConfettiButton variant="contained" color="primary">
  Contained
</ConfettiButton>

<ConfettiButton variant="outlined" color="secondary">
  Outlined
</ConfettiButton>

<ConfettiButton variant="text" color="success">
  Text
</ConfettiButton>
```

### Different Colors

```tsx
<ConfettiButton color="primary">Primary</ConfettiButton>
<ConfettiButton color="secondary">Secondary</ConfettiButton>
<ConfettiButton color="success">Success</ConfettiButton>
<ConfettiButton color="error">Error</ConfettiButton>
<ConfettiButton color="warning">Warning</ConfettiButton>
<ConfettiButton color="info">Info</ConfettiButton>
```

### Different Sizes

```tsx
<ConfettiButton size="small">Small</ConfettiButton>
<ConfettiButton size="medium">Medium</ConfettiButton>
<ConfettiButton size="large">Large</ConfettiButton>
```

### Custom Confetti Options

```tsx
<ConfettiButton
  confettiOptions={{
    particleCount: 200,
    spread: 100,
    origin: { y: 0.5 },
    colors: ['#ff0000', '#00ff00', '#0000ff'],
  }}
>
  Custom Confetti! 🎨
</ConfettiButton>
```

### Full Width Button

```tsx
<ConfettiButton fullWidth>Full Width Button</ConfettiButton>
```

### Using the Hook Directly

```tsx
import { useConfetti } from './providers/ConfettiContext';

function CustomComponent() {
  const { fireConfetti } = useConfetti();

  const handleCustomAction = () => {
    // Do something
    fireConfetti({
      particleCount: 150,
      spread: 80,
    });
  };

  return <button onClick={handleCustomAction}>Custom Action</button>;
}
```

## 🎨 API Reference

### ConfettiButton Props

| Prop              | Type                                                                      | Default       | Description                   |
| ----------------- | ------------------------------------------------------------------------- | ------------- | ----------------------------- |
| `children`        | `ReactNode`                                                               | -             | Button content                |
| `variant`         | `'contained' \| 'outlined' \| 'text'`                                     | `'contained'` | Button style variant          |
| `color`           | `'primary' \| 'secondary' \| 'success' \| 'error' \| 'warning' \| 'info'` | `'primary'`   | Button color                  |
| `size`            | `'small' \| 'medium' \| 'large'`                                          | `'medium'`    | Button size                   |
| `disabled`        | `boolean`                                                                 | `false`       | Disable the button            |
| `fullWidth`       | `boolean`                                                                 | `false`       | Make button full width        |
| `confettiOptions` | `ConfettiOptions`                                                         | `{}`          | Custom confetti configuration |
| `onClick`         | `(event: MouseEvent) => void`                                             | -             | Click handler                 |
| `className`       | `string`                                                                  | `''`          | Additional CSS classes        |
| `sx`              | `CSSProperties`                                                           | `{}`          | Custom styles object          |
| `style`           | `CSSProperties`                                                           | `{}`          | Inline styles                 |

### ConfettiOptions

```tsx
interface ConfettiOptions {
  particleCount?: number; // Number of confetti particles
  angle?: number; // Angle in degrees
  spread?: number; // Spread in degrees
  startVelocity?: number; // Initial velocity
  decay?: number; // Decay rate
  gravity?: number; // Gravity force
  drift?: number; // Horizontal drift
  ticks?: number; // Number of animation ticks
  origin?: {
    // Origin point (0-1)
    x?: number;
    y?: number;
  };
  colors?: string[]; // Array of color strings
  shapes?: ('square' | 'circle')[]; // Particle shapes
  scalar?: number; // Scale factor
  zIndex?: number; // Z-index
  disableForReducedMotion?: boolean; // Respect reduced motion
}
```

## 🏗️ Project Structure

```
react-confetti/
├── src/
│   ├── components/
│   │   ├── ConfettiButton.tsx        # Main button component
│   │   └── ConfettiButton.test.tsx   # Button component tests
│   ├── providers/
│   │   ├── ConfettiContext.tsx       # Global confetti provider
│   │   └── ConfettiContext.test.tsx  # Context provider tests
│   ├── hooks/
│   │   ├── useCounter.ts             # Custom counter hook
│   │   └── useCounter.test.ts        # Hook tests
│   ├── App.tsx                        # Main app component
│   ├── App.test.tsx                   # App integration tests
│   ├── index.tsx                      # Entry point
│   ├── setupTests.ts                  # Jest test setup
│   └── react-app-env.d.ts             # TypeScript declarations
├── public/
│   └── index.html
├── .prettierrc                        # Prettier configuration
├── .prettierignore                    # Prettier ignore rules
├── .eslintrc.json                     # ESLint configuration
├── tsconfig.json                      # TypeScript configuration
└── package.json
```

## 🛠️ Available Scripts

| Script               | Description                    |
| -------------------- | ------------------------------ |
| `pnpm start`         | Start development server       |
| `pnpm build`         | Build for production           |
| `pnpm test`          | Run tests once                 |
| `pnpm test:watch`    | Run tests in watch mode        |
| `pnpm test:coverage` | Run tests with coverage report |
| `pnpm format`        | Format code with Prettier      |
| `pnpm format:check`  | Check code formatting          |

## 🎯 Key Features Explained

### 🌐 Global Confetti Instance

The confetti canvas is initialized **once** at the app level using `ConfettiProvider`. This means:

- ✅ **Better Performance** - No multiple DOM elements created
- ✅ **Consistent Experience** - All buttons share the same canvas
- ✅ **Easy to Use** - Just wrap your app and use buttons anywhere

### 🎨 MUI-like Styling

The `ConfettiButton` component follows Material-UI design patterns:

- Familiar prop names (`variant`, `color`, `size`)
- Consistent styling system
- Easy to customize with `sx` and `style` props

### 📘 TypeScript Support

Full TypeScript support with:

- Exported types: `ConfettiOptions`, `ButtonVariant`, `ButtonColor`, `ButtonSize`
- Type-safe props and event handlers
- IntelliSense support in your IDE

## 🎨 Customization

### Custom Colors

You can extend the color palette by modifying the `colorPalette` object in `ConfettiButton.tsx`:

```tsx
const colorPalette: ColorPalette = {
  // Add your custom colors here
  custom: {
    contained: { backgroundColor: '#your-color', color: '#fff' },
    // ...
  },
};
```

### Custom Styles

Use the `sx` prop for theme-like styling or `style` for inline styles:

```tsx
<ConfettiButton
  sx={{ borderRadius: '20px', fontWeight: 'bold' }}
  style={{ boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}
>
  Custom Styled
</ConfettiButton>
```

## 🧪 Technologies Used

- ⚛️ **React 19.2.3** - UI library
- 📘 **TypeScript 5.9.3** - Type safety
- 🎊 **react-canvas-confetti 2.0.7** - Confetti animations
- 🧪 **Jest** - Testing framework
- 🧪 **React Testing Library** - Component testing utilities
- 🎨 **Prettier 3.7.4** - Code formatting
- 🔍 **ESLint** - Code linting
- 🚀 **Create React App** - Build tooling

## 📝 Development

### Code Formatting

This project uses Prettier for consistent code formatting. Format your code before committing:

```bash
pnpm format
```

### Type Checking

TypeScript is configured with strict mode enabled. Check for type errors:

```bash
pnpm build
```

### Testing

This project uses **Jest** and **React Testing Library** for comprehensive test coverage.

#### Running Tests

```bash
# Run all tests once
pnpm test

# Run tests in watch mode (recommended for development)
pnpm test:watch

# Run tests with coverage report
pnpm test:coverage
```

#### Test Structure

The project includes comprehensive test coverage:

- ✅ **Hook Tests** (`src/hooks/useCounter.test.ts`) - Tests for custom hooks
- ✅ **Component Tests** (`src/components/ConfettiButton.test.tsx`) - Tests for button component
- ✅ **Provider Tests** (`src/providers/ConfettiContext.test.tsx`) - Tests for context and provider
- ✅ **Integration Tests** (`src/App.test.tsx`) - Tests for the main app

#### Writing Tests

Example test structure:

```tsx
import { render, screen, fireEvent } from '@testing-library/react';
import ConfettiButton from './components/ConfettiButton';
import { ConfettiProvider } from './providers/ConfettiContext';

describe('ConfettiButton', () => {
  it('should render button with children', () => {
    render(
      <ConfettiProvider>
        <ConfettiButton>Click me</ConfettiButton>
      </ConfettiProvider>
    );
    expect(screen.getByText('Click me')).toBeInTheDocument();
  });
});
```

#### Test Setup

The project includes:

- `src/setupTests.ts` - Jest setup with custom matchers from `@testing-library/jest-dom`
- TypeScript support for Jest globals (`@types/jest`)
- Mocking support for `react-canvas-confetti`

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is open source and available under the MIT License.

## 🎉 Enjoy!

Have fun adding confetti to your React applications! 🎊✨

---

Made with ❤️ and lots of 🎊
