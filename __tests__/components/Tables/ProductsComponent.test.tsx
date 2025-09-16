jest.mock("@expo/vector-icons/EvilIcons", () => "MockEvilIcons");
jest.mock("@expo/vector-icons/FontAwesome", () => "MockFontAwesome");
jest.mock(
  "@expo/vector-icons/MaterialCommunityIcons",
  () => "MockMaterialCommunityIcons"
);

jest.mock("react-native-paper", () => ({
  DataTable: {
    Header: "MockDataTableHeader",
    Row: "MockDataTableRow",
    Cell: "MockDataTableCell",
    Title: "MockDataTableTitle",
  },
}));

jest.mock("react-native", () => {
  const mockPlatform = { OS: "web" };
  return {
    Platform: mockPlatform,
    StyleSheet: {
      create: (styles: Record<string, any>) => styles,
    },
    View: "MockView",
    TouchableOpacity: "MockTouchableOpacity",
  };
});

describe("ProductsComponent", () => {
  it("deve ser possível importar o componente", () => {
    const ProductsComponent =
      require("@/src/components/Tables/ProductsComponent").default;
    expect(ProductsComponent).toBeDefined();
  });
});
