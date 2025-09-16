jest.mock("@/src/services/api/simulacao", () => ({
  buscarProdutos: jest.fn().mockResolvedValue({
    data: [{ id: 1, nome: "Empréstimo Pessoal", taxaJuros: 1.99, prazo: 48 }],
  }),
  simular: jest.fn().mockResolvedValue({
    data: [{ meses: 12, taxaJuros: 0.0199 }],
  }),
}));

jest.mock(
  "@/src/components/Button/ButtonComponent",
  () => "MockButtonComponent"
);
jest.mock("@/src/components/Span/ErrorComponent", () => "MockErrorComponent");
jest.mock("@react-native-picker/picker", () => ({
  Picker: "MockPicker",
}));

describe("WebComponent", () => {
  it("testa se os mocks foram configurados", () => {
    const simulacao = require("@/src/services/api/simulacao");
    expect(simulacao.buscarProdutos).toBeDefined();
    expect(simulacao.simular).toBeDefined();
  });
});
