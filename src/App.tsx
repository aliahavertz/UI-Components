
import { Button } from "./components/Button";
import { themeClass } from "./styles/theme.css";

function App() {
  return (
    <main className={themeClass} style={{ padding: "48px" }}>
      <h1>UI Components Library</h1>

      <p>Reusable components built with React and Radix UI.</p>

      <section style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
        <Button variant="primary">Primary</Button>

        <Button variant="secondary">Secondary</Button>

        <Button variant="outline">Outline</Button>

        <Button variant="destructive">Destructive</Button>

        <Button variant="ghost">Ghost</Button>
      </section>

      <h2>Button Sizes</h2>

      <section style={{ display: "flex", gap: "12px", alignItems: "center" }}>
        <Button size="sm">Small</Button>

        <Button size="md">Medium</Button>

        <Button size="lg">Large</Button>
      </section>

      <h2>Button States</h2>

      <Button disabled>Disabled Button</Button>
    </main>
  );
}

export default App;
