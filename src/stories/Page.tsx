
import { Header } from "../components/Header";
import { Button } from "../components/Button";
import "./page.css";

export function Page() {
  return (
    <article>
      <Header
        logo={<span style={{ fontSize: "28px" }}>🚀</span>}
        title="UI Components"
        subtitle="Reusable component library"
        actions={
          <>
            <Button variant="outline">Log In</Button>
            <Button variant="primary">Sign Up</Button>
          </>
        }
      />

      <section className="storybook-page">
        <h2>Pages in Storybook</h2>
        <p>
          Build and review your reusable UI components independently
          using Storybook.
        </p>

        <p>
          This library includes reusable components built with React,
          TypeScript, Radix UI and Vanilla Extract.
        </p>

        <ul>
          <li>Build components independently.</li>
          <li>Document component variants and properties.</li>
          <li>Preview components with different states.</li>
        </ul>

        <p>
          Explore the component stories to see the available variants
          and configurations.
        </p>
      </section>
    </article>
  );
}
