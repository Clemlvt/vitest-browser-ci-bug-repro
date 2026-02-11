import { render, screen } from "@testing-library/react";
import { expect, test } from "vitest";

import { Card } from "./Component";

test("Card renders title", () => {
  render(<Card title="Test Title">Content</Card>);
  expect(screen.getByText("Test Title")).toBeDefined();
});

test("Card renders children", () => {
  render(<Card title="Title">Child Content</Card>);
  expect(screen.getByText("Child Content")).toBeDefined();
});
