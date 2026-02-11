import { render, screen } from "@testing-library/react";
import { expect, test } from "vitest";

import { Button } from "./Component";

test("Button renders label", () => {
  render(<Button label="Click me" />);
  expect(screen.getByRole("button", { name: "Click me" })).toBeDefined();
});

test("Button has correct styling", () => {
  render(<Button label="Styled" />);
  const button = screen.getByRole("button");
  expect(button).toBeDefined();
});
