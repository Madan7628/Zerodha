
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";
import { describe, test, expect } from "vitest";
import Hero from "../components/landingPage/home/Hero";

describe("hero component", () => {
  test("render hero Image", () => {
    render(<Hero />);

    const heroImage = screen.getByAltText("hero image");

    expect(heroImage).toBeInTheDocument();
    expect(heroImage).toHaveAttribute(
      "src",
      "media/images/homeHero.png"
    );
  });
});
