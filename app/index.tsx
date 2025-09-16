
import SimulationComponent from "@/src/components/Cards/SimulationComponent";
import MobileComponent from "@/src/components/Forms/MobileComponent";
import WebComponent from "@/src/components/Forms/WebComponent";
import GlobalLayout from "@/src/layout/GlobalLayout";
import { ImageBackground } from "expo-image";
import { useState } from "react";
import { Platform, StyleSheet, View } from "react-native";

export default function Index() {
  const [resultado, setResultado] = useState<Resultado | null>(null);

  interface Resultado {
    [key: string]: any;
  }

  function handleResultado(resultado: Resultado): void {
    setResultado(resultado);
  }

  return (
    <GlobalLayout>
      {!resultado && (
        <View style={styles.container}>
          {Platform.OS === "web" ? (
            <ImageBackground
              source={require("@/assets/images/Banner_credito.jpg")}
              style={styles.coverDesktop}
              imageStyle={{ opacity: 0.7 }}
            >
              <WebComponent onResultado={handleResultado} />
            </ImageBackground>
          ) : (
            <View style={styles.coverMobile}>
              <MobileComponent onResultado={handleResultado} />
            </View>
          )}
        </View>
      )}
      {resultado && (
        <SimulationComponent resultado={resultado} onResultado={handleResultado} />
      )}
    </GlobalLayout>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  coverDesktop: {
    flex: 1,
    width: "100%",
    height: "100%",
    padding: 80,
  },
  coverMobile: {
    flex: 1,
    width: "100%",
    padding: 15,
  },
});
