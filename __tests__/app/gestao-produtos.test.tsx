import GestaoProdutos from "@/app/gestao-produtos";
import { render, waitFor } from "@testing-library/react-native";
import React from "react";
import { Platform } from "react-native";

jest.mock("@/src/services/api/simulacao", () => ({
  buscarProdutos: jest
    .fn()
    .mockResolvedValue({ data: [{ id: "1", nome: "Emprestimo" }] }),
}));

jest.mock("@/src/services/api/admin", () => ({
  destroyProduct: jest.fn().mockResolvedValue({}),
}));

jest.mock("@/src/components/Tables/ProductsComponent", () => {
  return ({ products, onProductSelect }: any) => (
    <div data-testid="products-list">
      {products.map((p: any) => (
        <div
          key={p.id}
          data-testid={`product-${p.id}`}
          onClick={() => onProductSelect({ product: p, action: "info" })}
        >
          {p.nome}
        </div>
      ))}
    </div>
  );
});

jest.mock("@/src/components/Span/ProductComponent", () => {
  return ({ visible, onClose }: any) =>
    visible ? (
      <div data-testid="modal-close" onClick={onClose}>
        Fechar Modal
      </div>
    ) : null;
});

jest.mock("@/src/layout/GlobalLayout", () => {
  return ({ children }: any) => <>{children}</>;
});

jest.mock("@expo/vector-icons/AntDesign", () => "AntDesign");
jest.mock("@expo/vector-icons/EvilIcons", () => "EvilIcons");

describe("GestaoProdutos Component", () => {
  beforeEach(() => {
    Platform.OS = "web";
  });

  it("deve buscar produtos ao montar", async () => {
    const { buscarProdutos } = require("@/src/services/api/simulacao");

    render(<GestaoProdutos />);

    await waitFor(() => {
      expect(buscarProdutos).toHaveBeenCalled();
    });
  });
});
