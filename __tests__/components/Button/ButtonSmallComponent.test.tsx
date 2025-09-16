import ButtonSmallComponent from "@/src/components/Button/ButtonSmallComponent";
import { fireEvent, render } from "@testing-library/react-native";
import React from "react";

describe("ButtonSmallComponent", () => {
  it("deve renderizar sem falhar com o texto fornecido", () => {
    const { getByText } = render(
      <ButtonSmallComponent text="Botão Pequeno" onPress={() => {}} />
    );

    expect(getByText("Botão Pequeno")).toBeTruthy();
  });

  it("deve chamar onPress quando pressionado", () => {
    const onPressMock = jest.fn();
    const { getByText } = render(
      <ButtonSmallComponent text="Clique Aqui" onPress={onPressMock} />
    );

    fireEvent.press(getByText("Clique Aqui"));

    expect(onPressMock).toHaveBeenCalledTimes(1);
  });

  it("deve usar a variante primária por padrão", () => {
    const { getByText } = render(
      <ButtonSmallComponent text="Botão Primário" onPress={() => {}} />
    );

    const textElement = getByText("Botão Primário");

    expect(textElement.props.style[1]).toHaveProperty("color", "#fff");
  });

  it("deve usar a variante especificada quando fornecida", () => {
    const { getByText } = render(
      <ButtonSmallComponent
        text="Botão Default"
        variant="default"
        onPress={() => {}}
      />
    );

    const textElement = getByText("Botão Default");

    expect(textElement.props.style[1]).toHaveProperty("color", "#323232ff");
  });

  it("deve ter estilo definido para o texto", () => {
    const { getByText } = render(
      <ButtonSmallComponent text="Estilo Pequeno" onPress={() => {}} />
    );

    const textElement = getByText("Estilo Pequeno");
    expect(textElement.props.style).toBeDefined();
  });
});
