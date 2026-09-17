import { cleanup, render, screen } from "@testing-library/react";
import { describe, it, expect, vi, afterEach } from "vitest";
import CharacterCardSmall from "./CharacterCardSmall";
import "@testing-library/jest-dom/vitest";
import userEvent from "@testing-library/user-event";

afterEach(() => {
  cleanup();
});

describe("CharacterCardSmall", () => {
  it("displays the character name", () => {
    render(
      <CharacterCardSmall
        name="Rick Sanchez"
        image="rick.jpg"
        isFavorite={false}
        onToggleFavorite={vi.fn()}
        onDetails={vi.fn()}
      />,
    );

    expect(screen.getByText("Rick Sanchez")).toBeInTheDocument();
  });

  it("displays the character image", () => {
    render(
      <CharacterCardSmall
        name="Rick Sanchez"
        image="rick.jpg"
        isFavorite={false}
        onToggleFavorite={vi.fn()}
        onDetails={vi.fn()}
      />,
    );

    const image = screen.getByAltText("character image");
    expect(image).toHaveAttribute("src", "rick.jpg");
  });

  it("calls onDetails when Details is clicked", async () => {
    const user = userEvent.setup();
    const onDetails = vi.fn();

    render(
      <CharacterCardSmall
        name="Rick Sanchez"
        image="rick.jpg"
        isFavorite={false}
        onToggleFavorite={vi.fn()}
        onDetails={onDetails}
      />,
    );

    await user.click(screen.getByRole("button", { name: "Details" }));
    expect(onDetails).toHaveBeenCalledOnce();
  });

  it("matches snapshot", () => {
    const { container } = render(
      <CharacterCardSmall
        name="Rick Sanchez"
        image="rick.jpg"
        isFavorite={false}
        onToggleFavorite={vi.fn()}
        onDetails={vi.fn()}
      />,
    );

    expect(container).toMatchSnapshot();
  });
});
