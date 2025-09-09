import React from "react";
import { render, fireEvent, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import JumpGameIX from "./JumpGameIX";

describe("JumpGameIX Component Tests", () => {
  beforeEach(() => {
    render(<JumpGameIX />);
  });

  test("renders input field with default value", () => {
    const input = screen.getByTestId("array-input");
    expect(input).toBeInTheDocument();
    expect(input).toHaveValue("2,1,3");
  });

  test("calculates result correctly and displays it", () => {
    const calculateBtn = screen.getByTestId("calculate-button");
    fireEvent.click(calculateBtn);

    const result = screen.getByTestId("result-display");
    expect(result).toHaveTextContent("Result: [2, 2, 3]");
  });

  test("displays error message for invalid input", () => {
    const input = screen.getByTestId("array-input");
    fireEvent.change(input, { target: { value: "a,b,c" } });

    fireEvent.click(screen.getByTestId("calculate-button"));
    const error = screen.getByTestId("error-message");
    expect(error).toBeInTheDocument();
    expect(error).toHaveTextContent("Invalid number");
  });

  test("displays error when input is too long (>100000 elements)", () => {
    const longInput = Array.from({ length: 100001 }, () => 1).join(",");
    fireEvent.change(screen.getByTestId("array-input"), {
      target: { value: longInput },
    });

    fireEvent.click(screen.getByTestId("calculate-button"));
    const error = screen.getByTestId("error-message");
    expect(error).toHaveTextContent("Array length cannot exceed");
  });

  test("reset button clears input and result", () => {
    const input = screen.getByTestId("array-input");
    fireEvent.change(input, { target: { value: "5,4,3" } });

    fireEvent.click(screen.getByTestId("calculate-button"));
    expect(screen.getByTestId("result-display")).toBeInTheDocument();

    fireEvent.click(screen.getByTestId("reset-button"));
    expect(screen.getByTestId("array-input")).toHaveValue("2,1,3");
    expect(screen.queryByTestId("result-display")).not.toBeInTheDocument();
    expect(screen.queryByTestId("error-message")).not.toBeInTheDocument();
  });

  test("clicking example buttons updates the input field", () => {
    const exampleButtons = screen.getAllByRole("button");
    const example1Button = exampleButtons.find((btn) =>
      btn.textContent.includes("[2,1,3]")
    );
    const example2Button = exampleButtons.find((btn) =>
      btn.textContent.includes("[2,3,1]")
    );

    fireEvent.click(example2Button);
    expect(screen.getByTestId("array-input")).toHaveValue("2,3,1");

    fireEvent.click(example1Button);
    expect(screen.getByTestId("array-input")).toHaveValue("2,1,3");
  });

  test("visualization renders correctly after calculation", () => {
    fireEvent.click(screen.getByTestId("calculate-button"));

    const visualization = screen.getByTestId("visualization-container");
    const listItems = visualization.querySelectorAll("li");

    expect(listItems.length).toBeGreaterThan(0);
    expect(listItems[0]).toHaveTextContent(/max =/);
  });
});
