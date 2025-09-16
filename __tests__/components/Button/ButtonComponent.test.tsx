import ButtonComponent from "@/src/components/Button/ButtonComponent";
import { fireEvent, render } from "@testing-library/react-native";
import React from "react";

describe("ButtonComponent", () => {
  it("deve renderizar sem falhar com valores padrão", () => {
    const { getByText } = render(<ButtonComponent />);

    expect(getByText("Default Button")).toBeTruthy();
  });

  it("deve renderizar com texto personalizado", () => {
    const customText = "Botão de Teste";
    const { getByText } = render(<ButtonComponent text={customText} />);

    expect(getByText(customText)).toBeTruthy();
  });

  it("deve chamar onPress quando pressionado", () => {
    const onPressMock = jest.fn();
    const { getByText } = render(
      <ButtonComponent text="Clique Aqui" onPress={onPressMock} />
    );

    fireEvent.press(getByText("Clique Aqui"));

    expect(onPressMock).toHaveBeenCalledTimes(1);
  });

  it("deve renderizar com variante primária por padrão", () => {
    const { getByText } = render(<ButtonComponent />);

    const textElement = getByText("Default Button");

    expect(textElement.props.style[1]).toHaveProperty("color", "#fff");
  });

  it("deve renderizar com variante default quando especificado", () => {
    const { getByText } = render(<ButtonComponent variant="default" />);

    const textElement = getByText("Default Button");

    expect(textElement.props.style[1]).toHaveProperty("color", "#323232ff");
  });
});
