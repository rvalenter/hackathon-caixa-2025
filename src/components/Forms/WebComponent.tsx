import { buscarProdutos, simular } from "@/src/services/api/simulacao";
import { Picker } from "@react-native-picker/picker";
import React, { useEffect, useState } from "react";
import { StyleSheet, Text, TextInput, View } from "react-native";
import ButtonComponent from "../Button/ButtonComponent";
import ErrorComponent from "../Span/ErrorComponent";

type WebComponentProps = {
  onResultado?: (data: any) => void;
};

export default function WebComponent({ onResultado }: WebComponentProps) {
  type Produto = {
    id: string | number;
    nome: string;
    taxaJuros: number;
    prazo: number;
  };

  const [tipoCredito, setTipoCredito] = useState<string | number | null>(null);
  const [valor, setValor] = useState("");
  const [parcela, setParcela] = useState("");
  const [produtos, setProdutos] = useState<Produto[]>([]);
  const [modalError, setModalError] = useState(false);

  async function handleSimular() {
    const params = {
      tipoCredito: tipoCredito,
      valor: valor,
      parcelas: parcela,
    };
    await simular(params)
      .then((response) => {
        if (onResultado)
          onResultado({
            result: response.data,
            product: produtos.find((p) => p.id == tipoCredito),
          });
      })
      .catch((error) => {
        setModalError(true);
      });
  }

  async function handleGetProdutos() {
    await buscarProdutos()
      .then((response) => {
        setProdutos(response.data);
      })
      .catch((error) => {
        setModalError(true);
      });
  }

  function handleValorChange(
    text: string,
    maxValue: number | undefined,
    setValueFunction: React.Dispatch<React.SetStateAction<string>>
  ) {
    let num = text.replace(/\D/g, "");
    let valorNum = parseInt(num, 10);
    if (isNaN(valorNum)) valorNum = 0;
    if (valorNum < 1) valorNum = 1;
    if (typeof maxValue === "number" && valorNum > maxValue)
      valorNum = maxValue;
    setValueFunction(valorNum.toString());
  }

  useEffect(() => {
    handleGetProdutos();
  }, []);

  useEffect(() => {
    setValor("");
    setParcela("");
  }, [tipoCredito]);
  return (
    <>
      <View style={styles.formContainer}>
        <View>
          <Text style={styles.formTitle}>Qual seu crédito?</Text>
        </View>
        <View style={styles.formField}>
          <Picker
            selectedValue={tipoCredito}
            style={styles.input}
            onValueChange={setTipoCredito}
          >
            <Picker.Item label="Selecione" value={null} />
            {produtos.map((produto) => (
              <Picker.Item
                key={produto.id}
                label={produto.nome}
                value={produto.id}
              />
            ))}
          </Picker>
        </View>
        {tipoCredito && (
          <View style={styles.formField}>
            <Text style={styles.label}>Valor a Receber?</Text>
            <TextInput
              style={{ ...styles.input, textAlign: "right" }}
              value={valor}
              onChangeText={(text) => handleValorChange(text, 100000, setValor)}
              keyboardType="numeric"
              placeholder="Digite o valor desejado"
            />
          </View>
        )}
        {valor && (
          <View style={{ ...styles.formField, marginBottom: 36 }}>
            <Text style={styles.label}>Parcelas Para Pagar?</Text>
            <TextInput
              style={{ ...styles.input, textAlign: "right" }}
              value={parcela}
              onChangeText={(text) =>
                handleValorChange(
                  text,
                  parseInt(
                    (
                      produtos.find((p) => p.id == tipoCredito)?.prazo ?? ""
                    ).toString(),
                    10
                  ),

                  setParcela
                )
              }
              keyboardType="numeric"
              placeholder="Digite a quantidade de parcelas"
            />
          </View>
        )}
        {tipoCredito && valor && parcela && (
          <ButtonComponent
            variant="primary"
            text="Simular"
            onPress={handleSimular}
          />
        )}
      </View>
      {modalError && <ErrorComponent />}
    </>
  );
}

const styles = StyleSheet.create({
  input: {
    width: "100%",
    padding: 8,
    fontSize: 16,
    borderRadius: 5,
    borderWidth: 1,
    borderColor: "#ddd",
    marginBottom: 4,
    backgroundColor: "#fff",
    boxShadow: `5px 5px 5px -5px rgba(0,0,0,0.3)`,
  },
  formContainer: {
    position: "relative",
    width: "50%",
    borderRadius: 15,
    boxShadow: `6px 8px 9px -6px rgba(0,0,0,0.54)`,
    justifyContent: "center",
    paddingHorizontal: 30,
    paddingVertical: 20,
    backgroundColor: "rgba(255, 255, 255, 0.8)",
  },
  formTitle: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 24,
    color: "#1e40af",
  },
  formField: {
    marginBottom: 18,
  },
  label: {
    fontSize: 16,
    fontWeight: "500",
    marginBottom: 6,
    color: "#1e40af",
    textAlign: "left",
  },
});
