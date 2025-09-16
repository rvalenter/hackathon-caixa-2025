import * as React from "react";
import { DataTable } from "react-native-paper";

export default function ResultComponent({ resultado }: { resultado: any }) {
  return (
    <DataTable>
      <DataTable.Header>
        <DataTable.Title>Parcela</DataTable.Title>
        <DataTable.Title>Juros</DataTable.Title>
        <DataTable.Title>Amortização</DataTable.Title>
        <DataTable.Title>Valor Parcela</DataTable.Title>
      </DataTable.Header>
      {resultado[0].resultadoSimulacao[0].parcelas.map((item: any, idx: number) => (
        <DataTable.Row key={idx}>
          <DataTable.Cell>{item.numero}</DataTable.Cell>
          <DataTable.Cell>{item.valorJuros.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}</DataTable.Cell>
          <DataTable.Cell>{item.valorAmortizacao.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}</DataTable.Cell>
          <DataTable.Cell>{item.valorPrestacao.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}</DataTable.Cell>
        </DataTable.Row>
      ))}
    </DataTable>
  );
}
