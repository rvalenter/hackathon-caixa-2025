import SimulationComponent from "@/src/components/Cards/SimulationComponent";
import { render } from "@testing-library/react-native";
import React from "react";

// Mock dos componentes dependentes
jest.mock("@expo/vector-icons/Feather", () => "MockFeather");
jest.mock(
  "@/src/components/Button/ButtonComponent",
  () => "MockButtonComponent"
);
jest.mock(
  "@/src/components/Tables/ResultComponent",
  () => "MockResultComponent"
);

describe("SimulationComponent", () => {
  const mockResultado = {
    product: {
      nome: "Crédito Pessoal",
      id: 1,
    },
    result: [
      {
        meses: 12,
        taxaJuros: 0.0199, // 1.99%
        resultadoSimulacao: [
          {
            parcelas: [
              {
                numero: 1,
                valorPrestacao: 1000,
                valorJuros: 200,
                valorAmortizacao: 800,
              },
              {
                numero: 2,
                valorPrestacao: 1000,
                valorJuros: 180,
                valorAmortizacao: 820,
              },
            ],
          },
        ],
      },
    ],
  };

  const onResultadoMock = jest.fn();

  it("deve renderizar sem erros", () => {
    expect(() => {
      render(
        <SimulationComponent
          resultado={mockResultado}
          onResultado={onResultadoMock}
        />
      );
    }).not.toThrow();
  });

  it("deve mostrar informações básicas do empréstimo", () => {
    const { getAllByText } = render(
      <SimulationComponent
        resultado={mockResultado}
        onResultado={onResultadoMock}
      />
    );

    const textoTipo = getAllByText(/Tipo de empréstimo:/);
    expect(textoTipo.length).toBeGreaterThan(0);

    const textoTaxa = getAllByText(/Taxa efetiva mensal:/);
    expect(textoTaxa.length).toBeGreaterThan(0);

    const textoParcelas = getAllByText(/Parcelas:/);
    expect(textoParcelas.length).toBeGreaterThan(0);
  });

  it("deve renderizar textos para elementos essenciais", () => {
    const { getByText } = render(
      <SimulationComponent
        resultado={mockResultado}
        onResultado={onResultadoMock}
      />
    );

    expect(getByText("Seu Empréstimo:")).toBeTruthy();
    expect(getByText(/Tipo de empréstimo:/)).toBeTruthy();
    expect(getByText(/Parcelas:/)).toBeTruthy();
    expect(getByText(/Parcela mensal:/)).toBeTruthy();
    expect(getByText(/Valor total com juros:/)).toBeTruthy();
    expect(getByText("Forma de pagamento: Débito em conta")).toBeTruthy();
  });

  it("deve renderizar com diferentes valores de resultado", () => {
    const outroMockResultado = {
      product: {
        nome: "Financiamento Imobiliário",
        id: 2,
      },
      result: [
        {
          meses: 240,
          taxaJuros: 0.0075, // 0.75%
          resultadoSimulacao: [
            {
              parcelas: [
                {
                  numero: 1,
                  valorPrestacao: 2000,
                  valorJuros: 500,
                  valorAmortizacao: 1500,
                },
                {
                  numero: 2,
                  valorPrestacao: 2000,
                  valorJuros: 490,
                  valorAmortizacao: 1510,
                },
              ],
            },
          ],
        },
      ],
    };

    const { getByText } = render(
      <SimulationComponent
        resultado={outroMockResultado}
        onResultado={onResultadoMock}
      />
    );

    expect(getByText(/Financiamento Imobiliário/)).toBeTruthy();
    expect(getByText(/240/)).toBeTruthy();
  });
});
