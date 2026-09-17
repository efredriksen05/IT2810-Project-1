import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import "@testing-library/jest-dom/vitest";
import Searchbar from "./Searchbar";
import { describe, it, expect, vi, afterEach } from "vitest";

afterEach(() => {
  cleanup();
});

describe("Searchbar", () => {
  it("Searches based on a searchQuery", () => {
    const onSearchChange = vi.fn();
    render(<Searchbar searchQuery="Rick" onSearchChange={onSearchChange} />);
    const input = screen.getByRole("searchbox");

    expect(input).toHaveValue("Rick");
  });
  it("Searches based on a searchQuery with capital letters", () => {
    const onSearchChange = vi.fn();
    render(<Searchbar searchQuery="rIcK" onSearchChange={onSearchChange} />);
    const input = screen.getByRole("searchbox");

    expect(input).toHaveValue("rIcK");
  });

  it("calls onSearchChange when user types", async () => {
    const user = userEvent.setup();
    const onSearchChange = vi.fn();

    render(<Searchbar searchQuery="" onSearchChange={onSearchChange} />);

    const input = screen.getByRole("searchbox");

    await user.type(input, "Rick");

    expect(onSearchChange).toHaveBeenCalled();
  });
});
