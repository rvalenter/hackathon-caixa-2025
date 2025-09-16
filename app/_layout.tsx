import { DefaultTheme, ThemeProvider } from "@react-navigation/native";
import { Stack, Tabs } from "expo-router";
import { StatusBar } from "react-native";
import "react-native-reanimated";

export default function RootLayout() {
  return (
    <ThemeProvider value={DefaultTheme}>
      <StatusBar barStyle="light-content" />
      <Stack>
        <Tabs.Screen name="index" options={{ title: "Home" }} />
        <Tabs.Screen name="gestao-produtos" options={{ title: "Gestão" }} />
        <Tabs.Screen name="novo-produto" options={{ title: "Novo Produto" }} />
        <Tabs.Screen name="resultado" options={{ title: "Resultado" }} />
      </Stack>
    </ThemeProvider>
  );
}
