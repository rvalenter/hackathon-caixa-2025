import EvilIcons from "@expo/vector-icons/EvilIcons";
import FontAwesome from "@expo/vector-icons/FontAwesome";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import * as React from "react";
import { Platform, StyleSheet, TouchableOpacity, View } from "react-native";
import { DataTable } from "react-native-paper";

export default function ProductsComponent({
  products,
  onProductSelect,
}: {
  products: any[];
  onProductSelect: (product: any) => void;
}) {
  function handleProductSelect(product: any, action: string) {
    onProductSelect({ product, action });
  }

  return (
    <DataTable>
      <DataTable.Header>
        <DataTable.Title style={{ flex: 1, minWidth: "40%" }}>
          Nome
        </DataTable.Title>
        {Platform.OS === "web" && (
          <>
            <DataTable.Title>Taxa de Juros</DataTable.Title>
            <DataTable.Title>Prazo</DataTable.Title>
          </>
        )}
        <DataTable.Title>Ações</DataTable.Title>
      </DataTable.Header>
      {products.map((item: any, idx: number) => (
        <DataTable.Row key={idx}>
          <DataTable.Cell style={{ flex: 1, minWidth: "40%" }}>
            {item.nome}
          </DataTable.Cell>
          {Platform.OS === "web" && (
            <>
              <DataTable.Cell>{item.taxaJuros} % ao mês</DataTable.Cell>
              <DataTable.Cell>{item.prazo}</DataTable.Cell>
            </>
          )}
          <DataTable.Cell>
            <View style={styles.actionsContainer}>
              {Platform.OS !== "web" && (
                <>
                  <TouchableOpacity onPress={() => handleProductSelect(item, "info")}>
                    <View style={[styles.baseButton, styles.buttonInfo]}>
                      <MaterialCommunityIcons
                        name="information-variant"
                        size={20}
                        color="white"
                      />
                    </View>
                  </TouchableOpacity>
                </>
              )}
              <TouchableOpacity onPress={() => handleProductSelect(item, "edit")}>
                <View style={[styles.baseButton, styles.buttonEdit]}>
                  <FontAwesome name="edit" size={14} color="white" />
                </View>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => handleProductSelect(item, "delete")}>
                <View style={[styles.baseButton, styles.buttonTrash]}>
                  <EvilIcons name="trash" size={22} color="white" />
                </View>
              </TouchableOpacity>
            </View>
          </DataTable.Cell>
        </DataTable.Row>
      ))}
    </DataTable>
  );
}

const styles = StyleSheet.create({
  baseButton: {
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
    borderRadius: 20,
    padding: 4,
    height: 30,
    width: 30,
    boxShadow: `5px 5px 5px -5px rgba(0,0,0,0.3)`,
  },
  buttonTrash: {
    backgroundColor: "#df1f1fff",
  },
  buttonEdit: {
    backgroundColor: "#f59e0b",
  },
  buttonInfo: {
    backgroundColor: "#0891b2",
  },
  actionsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 10,
  },
});
