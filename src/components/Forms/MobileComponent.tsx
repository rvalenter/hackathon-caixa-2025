import { buscarProdutos, simular } from "@/src/services/api/simulacao";
import React, { useEffect, useState } from "react";
import { StyleSheet, Text, TextInput, View } from "react-native";
import ButtonComponent from "../Button/ButtonComponent";
import ProductsComponent from "../Cards/ProductsComponent";
import ErrorComponent from "../Span/ErrorComponent";

type MobileComponentProps = {
  onResultado?: (data: any) => void;
};

export default function MobileComponent({ onResultado }: MobileComponentProps) {
  type Produto = {
    id: number;
    nome: string;
    taxaJuros: number;
    prazo: number;
  };

  const [produtos, setProdutos] = useState<Produto[]>([]);
  const [tipoCredito, setTipoCredito] = useState<string | number | null>(null);
  const [valor, setValor] = useState("10000");
  const [parcela, setParcela] = useState("");
  const [modalError, setModalError] = useState(false);

  async function handleSimular() {
    const params = {
      tipoCredito: tipoCredito,
      valorDesejado: valor,
      prazo: parcela,
    };
    await simular(params)
      .then((response) => {
        if (onResultado)
          onResultado({
            result: response.data,
            product: produtos.find((p) => p.id == tipoCredito),
          });
      })
      .catch(() => {
        setModalError(true);
      });
  }

  async function handleGetProdutos() {
    await buscarProdutos()
      .then((response) => {
        setProdutos(
          response.data.map((produto: any) => ({
            ...produto,
            id:
              typeof produto.id === "string"
                ? parseInt(produto.id, 10)
                : produto.id,
          }))
        );
      })
      .catch(() => {
        setModalError(true);
      });
  }

  function handleValorChange(
    text: string,
    maxValue: number,
    setValueFunction: React.Dispatch<React.SetStateAction<string>>
  ) {
    let num = text.replace(/\D/g, "");
    let valorNum = parseInt(num, 10);
    if (isNaN(valorNum)) valorNum = 0;
    if (valorNum < 1) valorNum = 1;
    if (typeof maxValue == "number" && valorNum > maxValue)
      valorNum = maxValue;
    setValueFunction(valorNum.toString());
  }

  useEffect(() => {
    handleGetProdutos();
  }, []);

  useEffect(() => {
    let prazo =
      produtos.find((p) => p.id == tipoCredito)?.prazo.toString() ?? "";

    if (tipoCredito) {
      setValor("10000");
      setParcela(prazo);
      return;
    }

    setValor("");
    setParcela("");
  }, [tipoCredito]);

  return (
    <>
      <View style={styles.container}>
        <View>
          <View style={styles.titleContainer}>
            <Text style={styles.title}>Qual Seu Crédito?</Text>
          </View>
          {!tipoCredito && (
            <View style={styles.formField}>
              {produtos.map((produto) => (
                <ProductsComponent
                  key={produto.id}
                  product={produto}
                  button={true}
                  onPress={() => setTipoCredito(produto.id)}
                />
              ))}
            </View>
          )}
          <View>
            {tipoCredito && (
              <View>
                {produtos.find((p) => p.id === tipoCredito) && (
                  <ProductsComponent
                    product={produtos.find((p) => p.id == tipoCredito)!}
                    button={false}
                    onPress={() => null}
                  />
                )}
              </View>
            )}
            {tipoCredito && (
              <View style={styles.formField}>
                <Text style={styles.label}>Valor a Receber?</Text>
                <TextInput
                  style={styles.input}
                  value={valor}
                  onChangeText={(text) =>
                    handleValorChange(text ?? 1000, 100000, setValor)
                  }
                  keyboardType="numeric"
                  placeholder="Digite o valor desejado"
                />
              </View>
            )}
            {valor && (
              <View style={styles.formField }>
                <Text style={styles.label}>Parcelas Para Pagar?</Text>
                <TextInput
                  style={styles.input}
                  value={parcela}
                  keyboardType="numeric"
                  onChangeText={(text) =>
                    handleValorChange(
                      text,
                      parseInt((produtos.find((p) => p.id == tipoCredito)?.prazo ?? "").toString(), 10),
                      setParcela
                    )
                  }
                  placeholder="Digite a quantidade de parcelas"
                />
              </View>
            )}
          </View>
        </View>
        {valor && parcela && (
          <View style={styles.containerActionButtons}>
            <ButtonComponent
              variant="default"
              text="Voltar"
              onPress={() => setTipoCredito(null)}
            />
            <ButtonComponent
              variant="primary"
              text="Simular"
              onPress={() => handleSimular()}
            />
          </View>
        )}
      </View>
      {modalError && <ErrorComponent />}
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 8,
    paddingTop: 5,
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 5,
    color: "#1e40af",
  },
  picker: {
    height: 50,
    width: "100%",
    color: "#000",
    backgroundColor: "#fff",
    padding: 8,
    borderRadius: 5,
  },
  formField: {
    marginBottom: 15,
  },
  input: {
    width: "100%",
    padding: 8,
    fontSize: 16,
    borderWidth: 1,
    marginBottom: 4,
    borderColor: "#bbbbbbff",
    backgroundColor: "#fff",
    borderRadius: 8,
    height: 50,
    textAlign: "right",
    boxShadow: `5px 5px 5px -5px rgba(58, 58, 58, 0.5)`,
  },
  label: {
    fontSize: 16,
    fontWeight: "500",
    marginBottom: 5,
    color: "#1e40af",
    textAlign: "left",
  },
  dropDownPicker: {
    borderColor: "#bbbbbbff",
    backgroundColor: "#fff",
    borderRadius: 8,
    height: 50,
    boxShadow: `5px 5px 5px -5px rgba(0,0,0,0.3)`,
  },
  titleContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  containerActionButtons: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 20,
  },
});
