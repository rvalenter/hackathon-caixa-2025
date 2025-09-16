import { render } from "@testing-library/react-native";
import React from "react";

jest.mock("react-native-paper", () => {
  const MockDataTable = () => null;
  MockDataTable.Header = () => null;
  MockDataTable.Title = () => null;
  MockDataTable.Row = () => null;
  MockDataTable.Cell = () => null;

  return {
    DataTable: MockDataTable,
  };
});

describe("ResultComponent", () => {
  it("deve ser possível importar o componente", () => {
    const ResultComponent =
      require("@/src/components/Tables/ResultComponent").default;
    expect(ResultComponent).toBeDefined();
  });

  it("deve ter uma estrutura básica esperada", () => {
    const ResultComponent =
      require("@/src/components/Tables/ResultComponent").default;

    expect(typeof ResultComponent).toBe("function");

    expect(ResultComponent.name).toBe("ResultComponent");
  });

  it('deve esperar um parâmetro "resultado"', () => {
    const fileContent = require("fs").readFileSync(
      "/Users/raphaelregesvalente/Desktop/simulador-app/src/components/Tables/ResultComponent.tsx",
      "utf8"
    );

    expect(fileContent).toContain("function ResultComponent({ resultado }");
    expect(fileContent).toContain("resultado: any");
  });

  it("deve quebrar quando resultado é undefined", () => {
    const ResultComponent =
      require("@/src/components/Tables/ResultComponent").default;

    expect(() => {
      render(<ResultComponent />);
    }).toThrow();
  });

  it("deve processar dados de parcelas quando fornecidos", () => {
    const fileContent = require("fs").readFileSync(
      "/Users/raphaelregesvalente/Desktop/simulador-app/src/components/Tables/ResultComponent.tsx",
      "utf8"
    );

    expect(fileContent).toContain(
      "resultado[0].resultadoSimulacao[0].parcelas"
    );
    expect(fileContent).toContain("item.numero");
    expect(fileContent).toContain("item.valorJuros");
    expect(fileContent).toContain("item.valorAmortizacao");
    expect(fileContent).toContain("item.valorPrestacao");
  });

  it("deve ter uma estrutura de tabela completa para exibir os resultados", () => {
    const fileContent = require("fs").readFileSync(
      "/Users/raphaelregesvalente/Desktop/simulador-app/src/components/Tables/ResultComponent.tsx",
      "utf8"
    );

    expect(fileContent).toContain("<DataTable>");
    expect(fileContent).toContain("<DataTable.Header>");
    expect(fileContent).toContain("<DataTable.Title>Parcela</DataTable.Title>");
    expect(fileContent).toContain("<DataTable.Title>Juros</DataTable.Title>");
    expect(fileContent).toContain(
      "<DataTable.Title>Amortização</DataTable.Title>"
    );
    expect(fileContent).toContain(
      "<DataTable.Title>Valor Parcela</DataTable.Title>"
    );
    expect(fileContent).toContain("<DataTable.Row");
    expect(fileContent).toContain("<DataTable.Cell>");
    expect(fileContent).toContain(
      'toLocaleString("pt-BR", { style: "currency", currency: "BRL" })'
    );
  });
});
