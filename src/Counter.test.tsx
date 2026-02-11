import { render, screen } from "@testing-library/react";
import { expect, test } from "vitest";

import { Counter } from "./Component";

test("Counter renders initial state", () => {
  render(<Counter />);
  expect(screen.getByText("Count: 0")).toBeDefined();
});

test("Counter renders increment button", () => {
  render(<Counter />);
  expect(screen.getByRole("button", { name: "Increment" })).toBeDefined();
});
