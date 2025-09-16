import MobileComponent from "@/src/components/Forms/MobileComponent";
import { render, waitFor } from "@testing-library/react-native";
import React from "react";

const mockProdutos = [
  { id: 1, nome: "Empréstimo Pessoal", taxaJuros: 1.99, prazo: 48 },
  { id: 2, nome: "Financiamento", taxaJuros: 0.75, prazo: 120 },
];

const mockBuscarProdutos = jest.fn().mockResolvedValue({ data: mockProdutos });
const mockSimular = jest.fn().mockResolvedValue({
  data: [
    {
      meses: 12,
      taxaJuros: 0.0199,
      resultadoSimulacao: [
        {
          parcelas: [
            {
              numero: 1,
              valorPrestacao: 1000,
              valorJuros: 200,
              valorAmortizacao: 800,
            },
          ],
        },
      ],
    },
  ],
});

jest.mock("@/src/services/api/simulacao", () => ({
  buscarProdutos: () => mockBuscarProdutos(),
  simular: (params: any) => mockSimular(params),
}));

jest.mock(
  "@/src/components/Button/ButtonComponent",
  () => "MockButtonComponent"
);
jest.mock(
  "@/src/components/Cards/ProductsComponent",
  () => "MockProductsComponent"
);
jest.mock("@/src/components/Span/ErrorComponent", () => "MockErrorComponent");

describe("MobileComponent", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("deve renderizar sem erros", () => {
    expect(() => {
      render(<MobileComponent />);
    }).not.toThrow();
  });

  it("deve buscar produtos ao montar o componente", async () => {
    mockBuscarProdutos.mockClear();

    render(<MobileComponent />);

    await waitFor(() => {
      expect(mockBuscarProdutos).toHaveBeenCalledTimes(1);
    });
  });

  it("deve renderizar com callback onResultado", async () => {
    const onResultadoMock = jest.fn();
    mockBuscarProdutos.mockClear();

    render(<MobileComponent onResultado={onResultadoMock} />);

    await waitFor(() => {
      expect(mockBuscarProdutos).toHaveBeenCalledTimes(1);
    });
  });

  it("deve renderizar título corretamente", async () => {
    const renderResult = render(<MobileComponent />);

    await waitFor(() => {
      expect(renderResult.getByText("Qual Seu Crédito?")).toBeTruthy();
    });
  });

  it("deve renderizar sem erros após carregar produtos", async () => {
    mockBuscarProdutos.mockClear();

    render(<MobileComponent />);

    await waitFor(() => {
      expect(mockBuscarProdutos).toHaveBeenCalled();
    });
  });
});
