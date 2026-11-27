import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import "@testing-library/jest-dom/vitest";
import { afterEach, describe, expect, it, vi } from "vitest";

import CharacterFilters from "./CharacterFilters";
import type { SelectedFilters } from "../utils/filterCharacters";

// AI was used to create this test file
const noFilters: SelectedFilters = {
  favorite: [],
  gender: [],
  species: [],
  status: [],
};

afterEach(() => {
  cleanup();
});

describe("CharacterFilters", () => {
  it("renders a group for each filter category", () => {
    render(
      <CharacterFilters
        selectedFilters={noFilters}
        onFilterChange={vi.fn()}
        onClearFilters={vi.fn()}
      />,
    );

    // The options are rendered once for the mobile dropdown and once for the
    // desktop sidebar
    for (const category of ["Favorites", "Gender", "Species", "Status"]) {
      expect(screen.getAllByRole("group", { name: category })).toHaveLength(2);
    }
  });

  it("checks the options that are selected in the props", () => {
    render(
      <CharacterFilters
        selectedFilters={{ ...noFilters, gender: ["female"] }}
        onFilterChange={vi.fn()}
        onClearFilters={vi.fn()}
      />,
    );

    for (const checkbox of screen.getAllByRole("checkbox", {
      name: "Female",
    })) {
      expect(checkbox).toBeChecked();
    }
    for (const checkbox of screen.getAllByRole("checkbox", { name: "Male" })) {
      expect(checkbox).not.toBeChecked();
    }
  });

  it("calls onFilterChange when an option is selected", async () => {
    const user = userEvent.setup();
    const onFilterChange = vi.fn();

    render(
      <CharacterFilters
        selectedFilters={noFilters}
        onFilterChange={onFilterChange}
        onClearFilters={vi.fn()}
      />,
    );

    await user.click(screen.getAllByRole("checkbox", { name: "Alien" })[0]);

    expect(onFilterChange).toHaveBeenCalledWith("species", "alien", true);
  });

  it("calls onFilterChange when a selected option is cleared", async () => {
    const user = userEvent.setup();
    const onFilterChange = vi.fn();

    render(
      <CharacterFilters
        selectedFilters={{ ...noFilters, favorite: ["my favorites"] }}
        onFilterChange={onFilterChange}
        onClearFilters={vi.fn()}
      />,
    );

    await user.click(
      screen.getAllByRole("checkbox", { name: "My favorites" })[0],
    );

    expect(onFilterChange).toHaveBeenCalledWith(
      "favorite",
      "my favorites",
      false,
    );
  });

  it("keeps the mobile dropdown closed until the user opens it", async () => {
    const user = userEvent.setup();

    render(
      <CharacterFilters
        selectedFilters={noFilters}
        onFilterChange={vi.fn()}
        onClearFilters={vi.fn()}
      />,
    );

    const dropdown = screen.getByText("Filters").closest("details");
    expect(dropdown).not.toHaveAttribute("open");

    await user.click(screen.getByText("Filters"));

    expect(dropdown).toHaveAttribute("open");
  });

  it("disables the clear button when no filters are selected", () => {
    render(
      <CharacterFilters
        selectedFilters={noFilters}
        onFilterChange={vi.fn()}
        onClearFilters={vi.fn()}
      />,
    );

    for (const button of screen.getAllByRole("button", {
      name: "Clear all filters",
    })) {
      expect(button).toBeDisabled();
    }
  });

  it("calls onClearFilters when the clear button is clicked", async () => {
    const user = userEvent.setup();
    const onClearFilters = vi.fn();

    render(
      <CharacterFilters
        selectedFilters={{ ...noFilters, status: ["dead"] }}
        onFilterChange={vi.fn()}
        onClearFilters={onClearFilters}
      />,
    );

    const clearButtons = screen.getAllByRole("button", {
      name: "Clear all filters",
    });
    expect(clearButtons).toHaveLength(2);
    expect(clearButtons[0]).toBeEnabled();

    await user.click(clearButtons[0]);

    expect(onClearFilters).toHaveBeenCalledTimes(1);
  });
});
