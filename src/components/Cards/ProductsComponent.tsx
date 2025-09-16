import { StyleSheet, Text, View } from "react-native";
import ButtonSmallComponent from "../Button/ButtonSmallComponent";

interface Product {
  id: number;
  nome: string;
  taxaJuros: number;
  prazo: number;
}

interface ProductsComponentProps {
  product: Product;
  button: Boolean;
  onPress?: () => void;
}

export default function ProductsComponent({
  product,
  button,
  onPress,
}: ProductsComponentProps) {
  function cetAnualParaMensal(cetAnual: number): number {
    const mensal = Math.pow(1 + cetAnual / 100, 1 / 12) - 1;
    return +(mensal * 100).toFixed(2);
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>{product.nome}</Text>
      </View>
      <Text style={styles.info}>
        Taxa de Juros Mensal:{" "}
        <Text style={{ fontWeight: "bold", color: "#1e40af" }}>
          {product.taxaJuros}
        </Text>
        <Text style={{ fontWeight: "bold", color: "#1e40af" }}>%</Text>
      </Text>
      <Text style={styles.info}>
        Prazo Máximo:{" "}
        <Text style={{ fontWeight: "bold", color: "#1e40af" }}>
          {product.prazo}
        </Text>{" "}
        <Text style={{ fontWeight: "bold", color: "#1e40af" }}>meses</Text>
      </Text>
      {button && <ButtonSmallComponent text="Selecionar" onPress={onPress!} />}
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  container: {
    paddingHorizontal: 15,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderRadius: 10,
    borderColor: "#1e40af40",
    borderWidth: 1,
    marginBottom: 15,
    backgroundColor: "#ffffffff",
    boxShadow: `3px 3px 9px -6px rgba(0,0,0,0.3)`,
  },
  title: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 5,
    color: "#1e40af",
  },
  info: {
    fontSize: 14,
    color: "#666",
    marginBottom: 4,
  },
});
