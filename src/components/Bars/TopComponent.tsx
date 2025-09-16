import { Colors } from "@/src/constants/Colors";
import Entypo from "@expo/vector-icons/Entypo";
import FontAwesome from "@expo/vector-icons/FontAwesome";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { Image, ImageBackground } from "expo-image";
import { Link, useSegments } from "expo-router";
import { Platform, StyleSheet, Text, View } from "react-native";
import DefaultLinkComponent from "../Link/DefaultLinkComponent";

export default function TopComponent() {
  const segments = useSegments();

  return (
    <>
      {Platform.OS === "web" ? (
        <View style={styles.container}>
          <View style={styles.bar}>
            <Link href="/">
              <Image
                source={require("@/assets/images/caixa_semvolume_negativa-newc.png")}
                style={styles.logo}
              />
            </Link>
          </View>
          <View style={styles.barDesktop}>
            {!segments[segments.length - 1] ? (
              <DefaultLinkComponent variant="primary" href="/gestao-produtos">
                <Text style={{ marginRight: 6 }}>Gestão</Text>
                <Entypo name="tools" size={18} color="white" />
              </DefaultLinkComponent>
            ) : (
              <DefaultLinkComponent variant="primary" href="/">
                <MaterialIcons name="arrow-back-ios" size={10} color="white" />
                Voltar
              </DefaultLinkComponent>
            )}
          </View>
        </View>
      ) : (
        <ImageBackground
          source={require("@/assets/images/paisagem-mobile.png")}
          style={styles.coverMobile}
          imageStyle={{ contentFit: "cover", opacity: 0.8 }}
        >
          <View style={styles.mobileAdmin}>
            {!segments[segments.length - 1] ? (
              <DefaultLinkComponent variant="primary" href="/gestao-produtos">
                <View style={styles.linkManager}>
                  <FontAwesome name="cog" size={20} color="black" />
                </View>
              </DefaultLinkComponent>
            ) : (
              <DefaultLinkComponent variant="default" href="/">
                <View style={styles.linkManager}>
                  <Entypo name="home" size={20} color="#1e40af" />
                </View>
              </DefaultLinkComponent>
            )}
          </View>
          <View style={styles.containerMobile}>
            <View style={styles.bar}>
              <Image
                source={require("@/assets/images/caixa_semvolume_positiva-newc.png")}
                style={styles.logoMobile}
              />
            </View>
          </View>
        </ImageBackground>
      )}
    </>
  );
}

const styles = StyleSheet.create({
  linkManager: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#e7e7e7ff",
    borderRadius: 20,
    padding: 8,
    height: 40,
    width: 40,
    boxShadow: `5px 5px 5px -5px rgba(0,0,0,0.3)`,
  },
  coverMobile: {
    width: "100%",
    minHeight: 300,
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
    top: -60,
    marginBottom: -50,
  },
  containerMobile: {
    paddingTop: 60,
    paddingLeft: 30,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  logoMobile: {
    height: 70,
    width: 220,
    marginRight: 20,
    position: "relative",
    top: 40,
  },
  container: {
    padding: 40,
    paddingHorizontal: 70,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: Colors.top.background,
  },
  bar: {
    flexDirection: "row",
    alignItems: "flex-end",
    gap: 16,
  },
  barDesktop: {
    flexDirection: "row",
    alignItems: "flex-end",
    gap: 16,
    paddingTop: 40,
  },
  title: {
    fontSize: 44,
    fontWeight: "bold",
    color: "#1e40af",
  },
  logo: {
    height: 65,
    width: 200,
    marginRight: 20,
  },
  mobileAdmin: {
    position: "absolute",
    top: 120,
    paddingHorizontal: 25,
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-end",
  },
});
