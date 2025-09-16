import { storeProduct, updateProduct } from "@/src/services/api/admin";
import FontAwesome from "@expo/vector-icons/FontAwesome";
import React, { useEffect, useState } from "react";
import {
  Modal,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import ButtonComponent from "../Button/ButtonComponent";

type Product = {
  id?: string | number;
  nome?: string;
  taxaJuros?: number;
  prazo?: number;
};

export default function ProductComponent({
  visible,
  product,
  type,
  onClose,
  onSave,
}: {
  visible: boolean;
  product: Product | null;
  type: string;
  onClose?: (data: any) => void;
  onSave?: () => void;
}) {
  const [nome, setNome] = useState("");
  const [taxaJuros, setTaxaJuros] = useState("");
  const [prazo, setPrazo] = useState("");

  function handleClose() {
    if (onClose) {
      onClose(false);
    }
  }

  async function handleSave() {
    const productData = {
      nome,
      taxaJuros,
      prazo,
    };

    if (type === "edit" && product && product.id !== undefined) {
      await updateProduct(String(product.id), productData);
    } else {
      await storeProduct(productData);
    }

    if (onSave) {
      onSave();
    }

    handleClose();
  }

  useEffect(() => {
    if (product) {
      setNome(product.nome || "");
      setTaxaJuros(product.taxaJuros !== undefined && product.taxaJuros !== null ? String(product.taxaJuros) : "");
      setPrazo(product.prazo !== undefined && product.prazo !== null ? String(product.prazo) : "");
    }
  }, [product]);

  return (
    <View style={styles.container}>
      <Modal
        visible={visible}
        transparent
        animationType="fade"
        onRequestClose={() => {}}
      >
        <View style={styles.overlay}>
          <View style={styles.modalContent}>
            <View style={styles.header}>
              <TouchableOpacity onPress={() => handleClose()}>
                <FontAwesome name="times" size={30} color="black" />
              </TouchableOpacity>
            </View>
            <View style={styles.formContainer}>
              <View style={styles.formField}>
                <Text style={styles.label}>Nome do Produto:</Text>
                <TextInput
                  editable={type !== "info"}
                  selectTextOnFocus={type !== "info"}
                  style={type !== "info" ? styles.input : styles.inputView}
                  value={nome}
                  onChangeText={setNome}
                />
              </View>
              <View style={styles.formField}>
                <Text style={styles.label}>Taxa de Juros ao Mês:</Text>
                <TextInput
                  editable={type !== "info"}
                  selectTextOnFocus={type !== "info"}
                  style={type !== "info" ? styles.input : styles.inputView}
                  value={taxaJuros ? String(taxaJuros) : ""}
                  onChangeText={setTaxaJuros}
                />
              </View>
              <View style={styles.formField}>
                <Text style={styles.label}>Prazo Máximo:</Text>
                <TextInput
                  editable={type !== "info"}
                  selectTextOnFocus={type !== "info"}
                  style={type !== "info" ? styles.input : styles.inputView}
                  value={prazo ? String(prazo) : ""}
                  onChangeText={setPrazo}
                />
              </View>
            </View>
            <View style={styles.footer}>
              {type !== "info" && (
                <ButtonComponent text="Salvar" variant="primary" onPress={() => handleSave()} />
              )}
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    width: "100%",
  },
  formContainer: {
    width: "100%",
  },
  header: {
    width: "100%",
    height: 70,
    flexDirection: "row",
    justifyContent: "flex-end",
    alignItems: "center",
    padding: 8,
  },
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.6)",
    justifyContent: "center",
    alignItems: "center",
    padding: 30,
  },
  modalContent: {
    backgroundColor: "#fff", // vermelho
    paddingHorizontal: 24,
    paddingBottom: 24,
    borderRadius: 12,
    alignItems: "center",
    minWidth: "50%",
    maxWidth: 400,
    minHeight: 200,
    elevation: 6,
  },
  errorText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
    textAlign: "center",
  },
  formField: {
    marginBottom: 15,
  },
  input: {
    width: 270,
    minWidth: "100%",
    padding: 8,
    fontSize: 16,
    borderWidth: 1,
    borderColor: "#bbbbbbff",
    marginBottom: 4,
    backgroundColor: "#f3f3f6ff",
    borderRadius: 8,
    height: 35,
    textAlign: "left",
    boxShadow: `5px 5px 5px -5px rgba(58, 58, 58, 0.5)`,
  },
  inputView: {
    width: 270,
    minWidth: "100%",
    fontSize: 16,
    marginBottom: 4,
    backgroundColor: "#ffffffff",
    borderRadius: 8,
    height: 35,
    textAlign: "left",
  },
  label: {
    fontSize: 16,
    fontWeight: "500",
    marginBottom: 5,
    color: "#1e40af",
    textAlign: "left",
  },
  footer: {
    width: "100%",
    flexDirection: "row",
    justifyContent: "flex-end",
    alignItems: "center",
    padding: 8,
  },
});
