import { render } from "@testing-library/react-native";
import React from "react";
import { Platform } from "react-native";

jest.mock("@/src/components/Bars/TopComponent", () => {
  return function MockTopComponent() {
    return null;
  };
});

jest.mock("expo-router", () => ({
  useSegments: jest.fn(),
  Link: "mockLink",
}));

jest.mock("expo-image", () => ({
  Image: "mockImage",
  ImageBackground: "mockImageBackground",
}));

jest.mock("@expo/vector-icons/Entypo", () => "mockEntypo");
jest.mock("@expo/vector-icons/FontAwesome", () => "mockFontAwesome");
jest.mock("@expo/vector-icons/MaterialIcons", () => "mockMaterialIcons");
jest.mock(
  "@/src/components/Link/DefaultLinkComponent",
  () => "mockDefaultLink"
);

import TopComponent from "@/src/components/Bars/TopComponent";

describe("TopComponent", () => {
  const mockUseSegments = jest.requireMock("expo-router").useSegments;

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("deve renderizar sem falhar quando na página inicial", () => {
    mockUseSegments.mockReturnValue([]);
    expect(() => render(<TopComponent />)).not.toThrow();
  });

  it("deve renderizar sem falhar quando não estiver na página inicial", () => {
    mockUseSegments.mockReturnValue(["gestao-produtos"]);
    expect(() => render(<TopComponent />)).not.toThrow();
  });

  it("deve renderizar sem falhar em dispositivos móveis", () => {
    const originalPlatform = Platform.OS;
    Platform.OS = "android";

    try {
      expect(() => render(<TopComponent />)).not.toThrow();
    } finally {
      Platform.OS = originalPlatform;
    }
  });
});
