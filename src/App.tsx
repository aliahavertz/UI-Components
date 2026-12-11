
import { Button } from "./components/Button";
import { Label } from "./components/Label";

function App() {
  return (
    <main style={{ padding: "32px", maxWidth: "600px" }}>
      <h1>UI Components Library</h1>
      <p>Reusable components built with React and Radix UI.</p>

      <section style={{ marginBottom: "32px" }}>
        <h2>Button Variants</h2>

        <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
          <Button variant="primary">Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="destructive">Destructive</Button>
          <Button variant="ghost">Ghost</Button>
        </div>
      </section>

      <section style={{ marginBottom: "32px" }}>
        <h2>Button Sizes</h2>

        <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
          <Button size="sm">Small</Button>
          <Button size="md">Medium</Button>
          <Button size="lg">Large</Button>
        </div>
      </section>

      <section style={{ marginBottom: "32px" }}>
        <h2>Button States</h2>
        <Button disabled>Disabled Button</Button>
      </section>

      <section style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
        <h2>Label Component</h2>

        <Label htmlFor="email" required>
          Email Address
        </Label>

        <input
          id="email"
          type="email"
          placeholder="Enter your email"
          style={{
            padding: "10px",
            border: "1px solid #E2E8F0",
            borderRadius: "8px",
          }}
        />
      </section>
    </main>
  );
}

export default App;
