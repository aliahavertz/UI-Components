# UI Components

A reusable React component library built with **React, TypeScript, Radix UI, Vanilla Extract and Storybook**.

UI Components provides reusable, customizable and consistently styled components that can be integrated into React applications.

## Features

- Reusable React components
- TypeScript support
- Component variants and styling with Vanilla Extract
- Accessible primitives using Radix UI where appropriate
- Component documentation and previews with Storybook

## Tech Stack

- React 19
- TypeScript
- Vite
- Radix UI
- Vanilla Extract
- Storybook
- pnpm

## Available Components

| Component | Description |
|---|---|
| Button | Reusable button with different variants and sizes |
| Header | Customizable application header |
| Footer | Footer with branding and navigation links |
| Label | Form label with required, optional and error states |
| Fields | Reusable text input with labels and helper messages |
| Select | Customizable native select input |
| Checkbox | Checkbox with label, description and error message |

## Getting Started

### Prerequisites

Make sure you have installed:

- Node.js
- pnpm

### Installation

Clone the repository:

```bash
git clone https://github.com/aliahavertz/UI-Components.git
```

Navigate into the project:

```bash
cd UI-Components
```

Install dependencies:

```bash
pnpm install
```

## Development

Start the Vite development server:

```bash
pnpm dev
```

## Storybook

Run Storybook to explore the available components and their variations:

```bash
pnpm storybook
```

Storybook will be available at:

```text
http://localhost:6006
```

## Building the Library

Generate the production build:

```bash
pnpm build
```

The generated files are placed in the `dist` directory.

The build includes:

- ES Module output
- CommonJS output
- CSS stylesheet
- TypeScript declaration files

## Usage

After installing or linking the library into another React project, import the components:

```tsx
import { Button, Header, Footer, Label, Fields, Select, Checkbox } from "ui-components";
import "ui-components/style.css";

function App() {
  return (
    <div>
      <Header title="My Application" />

      <Button variant="primary">
        Get Started
      </Button>

      <Fields label="Username" placeholder="Enter username" />

      <Checkbox label="Remember me" />
    </div>
  );
}

export default App;
```

## Project Structure

```text
UI-Components/
├── .storybook/
├── public/
├── src/
│   ├── components/
│   │   ├── Button/
│   │   ├── Header/
│   │   ├── Footer/
│   │   ├── Label/
│   │   ├── Fields/
│   │   ├── Select/
│   │   └── Checkbox/
│   ├── styles/
│   └── index.ts
├── package.json
├── tsconfig.json
├── tsconfig.build.json
└── vite.config.ts
```

## Author

Developed as a personal project to explore reusable component development, React, TypeScript and frontend architecture.

---

**Built with React and TypeScript.**