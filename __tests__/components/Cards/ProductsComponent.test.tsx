import ProductsComponent from "@/src/components/Cards/ProductsComponent";
import { render } from "@testing-library/react-native";
import React from "react";

jest.mock("@/src/components/Button/ButtonSmallComponent", () => {
  return function MockButtonSmall(props: any) {
    return null;
  };
});

describe("ProductsComponent", () => {
  const mockProduct = {
    id: 1,
    nome: "Empréstimo Pessoal",
    taxaJuros: 1.99,
    prazo: 48,
  };

  it("deve renderizar sem erros", () => {
    expect(() => {
      render(<ProductsComponent product={mockProduct} button={false} />);
    }).not.toThrow();
  });

  it("deve renderizar informações do produto corretamente", () => {
    const { getByText } = render(
      <ProductsComponent product={mockProduct} button={false} />
    );

    expect(getByText("Empréstimo Pessoal")).toBeTruthy();

    const taxaText = getByText(/1\.99/);
    expect(taxaText).toBeTruthy();

    expect(getByText("48")).toBeTruthy();
  });

  it("deve renderizar sem erros quando button é true", () => {
    const onPressMock = jest.fn();
    expect(() => {
      render(
        <ProductsComponent
          product={mockProduct}
          button={true}
          onPress={onPressMock}
        />
      );
    }).not.toThrow();
  });

  it("deve renderizar corretamente produtos com diferentes valores", () => {
    const outroMockProduct = {
      id: 2,
      nome: "Financiamento",
      taxaJuros: 0.75,
      prazo: 120,
    };

    const { getByText } = render(
      <ProductsComponent product={outroMockProduct} button={false} />
    );

    expect(getByText("Financiamento")).toBeTruthy();

    const taxaText = getByText(/0\.75/);
    expect(taxaText).toBeTruthy();

    expect(getByText("120")).toBeTruthy();
  });
});
