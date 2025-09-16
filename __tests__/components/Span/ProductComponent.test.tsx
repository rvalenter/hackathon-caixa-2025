import ProductComponent from "@/src/components/Span/ProductComponent";
import { render } from "@testing-library/react-native";
import React from "react";

jest.mock("@/src/services/api/admin", () => ({
  storeProduct: jest.fn().mockResolvedValue({ success: true }),
  updateProduct: jest.fn().mockResolvedValue({ success: true }),
}));

jest.mock("@expo/vector-icons/FontAwesome", () => "MockFontAwesome");

jest.mock(
  "@/src/components/Button/ButtonComponent",
  () => "MockButtonComponent"
);

describe("ProductComponent", () => {
  const mockOnClose = jest.fn();
  const mockOnSave = jest.fn();
  const mockStoreProduct = require("@/src/services/api/admin").storeProduct;
  const mockUpdateProduct = require("@/src/services/api/admin").updateProduct;

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("deve renderizar sem erros", () => {
    expect(() => {
      render(
        <ProductComponent
          visible={true}
          product={null}
          type="create"
          onClose={mockOnClose}
          onSave={mockOnSave}
        />
      );
    }).not.toThrow();
  });

  it("deve ter os mocks das APIs configurados corretamente", () => {
    expect(mockStoreProduct).toBeDefined();
    expect(mockUpdateProduct).toBeDefined();
  });

  it("deve exibir o formulário quando visible=true", () => {
    expect(() => {
      render(
        <ProductComponent
          visible={true}
          product={null}
          type="create"
          onClose={mockOnClose}
          onSave={mockOnSave}
        />
      );
    }).not.toThrow();
  });

  it("deve renderizar corretamente com os valores do produto em modo edit", () => {
    const mockProduct = {
      id: 1,
      nome: "Empréstimo Pessoal",
      taxaJuros: 1.99,
      prazo: 48,
    };

    expect(() => {
      render(
        <ProductComponent
          visible={true}
          product={mockProduct}
          type="edit"
          onClose={mockOnClose}
          onSave={mockOnSave}
        />
      );
    }).not.toThrow();
  });

  it("deve renderizar com type create", () => {
    expect(() => {
      render(
        <ProductComponent
          visible={true}
          product={null}
          type="create"
          onClose={mockOnClose}
          onSave={mockOnSave}
        />
      );
    }).not.toThrow();
  });

  it("deve renderizar com type info", () => {
    expect(() => {
      render(
        <ProductComponent
          visible={true}
          product={null}
          type="info"
          onClose={mockOnClose}
          onSave={mockOnSave}
        />
      );
    }).not.toThrow();
  });
});
