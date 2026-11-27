import { cleanup, render, screen } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";
import { afterEach, expect, it } from "vitest";

import HeroPage from "./HeroPage";

// AI was used to create this test file
afterEach(() => {
  cleanup();
});

it("renders the logo as the page's only main heading", () => {
  render(<HeroPage />);

  const headings = screen.getAllByRole("heading", { level: 1 });
  expect(headings).toHaveLength(1);
  expect(headings[0]).toHaveAccessibleName("Rick and Morty Character Explorer");
});
