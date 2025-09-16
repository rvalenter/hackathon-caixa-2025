import ErrorComponent from "@/src/components/Span/ErrorComponent";
import { render } from "@testing-library/react-native";
import React from "react";

const setTimeoutSpy = jest.spyOn(global, "setTimeout");
const clearTimeoutSpy = jest.spyOn(global, "clearTimeout");

describe("ErrorComponent", () => {
  beforeEach(() => {
    setTimeoutSpy.mockClear();
    clearTimeoutSpy.mockClear();
  });

  it("deve renderizar sem erros", () => {
    expect(() => {
      render(<ErrorComponent />);
    }).not.toThrow();
  });

  it("deve exibir mensagem de erro corretamente", () => {
    const { getByText } = render(<ErrorComponent />);
    expect(getByText("Opsss! Algo deu errado.")).toBeTruthy();
  });

  it("deve configurar um timer para fechar o modal", () => {
    render(<ErrorComponent />);
    expect(setTimeoutSpy).toHaveBeenCalledWith(expect.any(Function), 3000);
  });

  it("deve limpar o timer quando o componente é desmontado", () => {
    const mockTimerId = 123;
    setTimeoutSpy.mockReturnValueOnce(mockTimerId);

    const { unmount } = render(<ErrorComponent />);
    unmount();

    expect(clearTimeoutSpy).toHaveBeenCalled();
  });
});
