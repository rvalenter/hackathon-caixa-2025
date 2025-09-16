import Feather from '@expo/vector-icons/Feather';
import { useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import ButtonComponent from "../Button/ButtonComponent";
import ResultComponent from "../Tables/ResultComponent";

export default function SimulationComponent({ resultado, onResultado }: { resultado: any, onResultado: (resultado: any) => void  }) {
  const [showDetails, setShowDetails] = useState<boolean>(false);

  interface ParcelaItem {
  numero: number;
  valorPrestacao: number;
  valorJuros: number;
  valorAmortizacao: number;
}

function amount(parcelas: ParcelaItem[], campo: keyof ParcelaItem): string {
  const total = parcelas.reduce((sum, item) => {
    return sum + item[campo];
  }, 0);
  
  return total.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}

  return (
    <View style={styles.container}>
      <View>
        <Text style={styles.h1}>Seu Empréstimo:</Text>
        <Text style={styles.h2}>
          Tipo de empréstimo: {resultado.product.nome}
        </Text>
        <Text style={styles.h2}>
          Valor contratado:{" "}
          {amount(resultado.result[0].resultadoSimulacao[0].parcelas, "valorAmortizacao")}
        </Text>
        <View>
          <View style={styles.containerDetailsMenu}>
            <Text style={{ fontSize: 16, fontWeight: "bold" }}>
              Parcelas: {resultado.result[0].meses}
            </Text>
            <TouchableOpacity
              style={styles.detailsButton}
              onPress={() => setShowDetails(!showDetails)}
            >
              {showDetails ? (
                <Feather name="minimize-2" size={20} color="white" />
              ) : (
                <Feather name="maximize-2" size={20} color="white" />
              )}
            </TouchableOpacity>
          </View>
          {showDetails && (
            <View>
              <ResultComponent resultado={resultado.result} />
            </View>
          )}
        </View>
        <Text style={styles.h2}>
          Taxa efetiva mensal: {resultado.result[0].taxaJuros * 100} % ao mês
        </Text>
        <Text style={styles.h2}>
          Parcela mensal:{" "}
          {resultado.result[0].resultadoSimulacao[0].parcelas[0].valorPrestacao.toLocaleString(
            "pt-BR",
            {
              style: "currency",
              currency: "BRL",
            }
          )}
        </Text>
        <Text style={styles.h2}>
          Valor total com juros: {amount(resultado.result[0].resultadoSimulacao[0].parcelas, "valorPrestacao")}
        </Text>
        <Text style={styles.h2}>Forma de pagamento: Débito em conta</Text>
      </View>
      <View style={styles.containerActions}>
        <ButtonComponent
          text="Simular"
          variant="default"
          onPress={() => onResultado(null)}
        />
        <ButtonComponent
          text="Contratar"
          variant="primary"
          onPress={() => {}}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  containerDetailsMenu: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderBottomWidth: 1,
    borderBottomColor: "#1e40af58",
    paddingBottom: 5,
  },
  containerActions: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 20,
  },
  h1: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 20,
    color: "#1e40af",
  },
  h2: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#373737ff",
    borderBottomWidth: 1,
    borderBottomColor: "#1e40af58",
    paddingVertical: 14,
  },
  detailsButton: {
    marginTop: 8,
    flexDirection: "row",
    backgroundColor: "#007bff",
    borderRadius: 5,
    alignItems: "center",
    justifyContent: "center",
    width: 40,
    height: 35,
  },
});
