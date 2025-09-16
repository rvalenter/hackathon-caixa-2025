import DefaultLinkComponent from "@/src/components/Link/DefaultLinkComponent";
import { render } from "@testing-library/react-native";
import React from "react";

jest.mock("expo-font", () => ({
  useFonts: () => [true],
}));

jest.mock("expo-router", () => ({
  Link: "Link",
}));

jest.mock("@/src/constants/Colors", () => ({
  Colors: {
    primary: {
      color: "#0000FF",
      hover: "#0000AA",
    },
    default: {
      color: "#000000",
      hover: "#333333",
    },
    link: {
      color: "#0078D7",
      hover: "#0063B1",
    },
  },
}));

describe("DefaultLinkComponent", () => {
  it("deve renderizar sem erros", () => {
    expect(() => {
      render(
        <DefaultLinkComponent href="/">Link de Teste</DefaultLinkComponent>
      );
    }).not.toThrow();
  });

  it("deve renderizar com variante padrão (primary)", () => {
    expect(() => {
      render(
        <DefaultLinkComponent href="/">Link de Teste</DefaultLinkComponent>
      );
    }).not.toThrow();
  });

  it("deve renderizar com variante default quando especificado", () => {
    expect(() => {
      render(
        <DefaultLinkComponent href="/" variant="default">
          Link de Teste
        </DefaultLinkComponent>
      );
    }).not.toThrow();
  });

  it("deve renderizar com variante link quando especificado", () => {
    expect(() => {
      render(
        <DefaultLinkComponent href="/" variant="link">
          Link de Teste
        </DefaultLinkComponent>
      );
    }).not.toThrow();
  });
});
