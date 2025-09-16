import ProductComponent from "@/src/components/Span/ProductComponent";
import ProductsComponent from "@/src/components/Tables/ProductsComponent";
import GlobalLayout from "@/src/layout/GlobalLayout";
import { destroyProduct } from "@/src/services/api/admin";
import { buscarProdutos } from "@/src/services/api/simulacao";
import AntDesign from "@expo/vector-icons/AntDesign";
import EvilIcons from "@expo/vector-icons/EvilIcons";
import * as React from "react";
import { useEffect, useState } from "react";
import {
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function GestaoProdutos() {
  const [products, setProducts] = useState([]);
  const [product, setProduct] = useState<any | null>(null);
  const [visible, setVisible] = useState(false);
  const [type, setType] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [showSearch, setShowSearch] = useState(false);

  function handleProductSelect({
    product,
    action,
  }: {
    product: any;
    action: string;
  }) {
    switch (action) {
      case "info":
        handleInfoProduct(product);
        break;
      case "edit":
        handleUpdateProduct(product);
        break;
      case "delete":
        handleDestroyProduct(product.id);
        break;
      default:
        break;
    }
  }

  async function handleDestroyProduct(productId: string) {
    await destroyProduct(productId).then(() => {
      fetchProducts();
    });
  }

  function handleUpdateProduct(productData: any) {
    setVisible(true);
    setProduct(productData);
    setType("edit");
  }

  function handleCreateProduct() {
    setVisible(true);
    setProduct(null);
    setType("store");
  }

  function handleInfoProduct(productData: any) {
    setVisible(true);
    setProduct(productData);
    setType("info");
  }

  function filterProducts() {
    if (searchTerm === "") return products;

    return products.filter((product: any) =>
      product.nome.toString().toLowerCase().includes(searchTerm.toLowerCase())
    );
  }

  async function fetchProducts() {
    const response = await buscarProdutos();
    setProducts(response.data);
  }

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <>
      <GlobalLayout>
        <View style={styles.container}>
          <View style={styles.menu}>
            <View>
              <Text style={styles.h1}>Gestão de Produtos</Text>
            </View>
            <View style={styles.buttonContainer}>
              <View
                style={{ flexDirection: "row", alignItems: "center", gap: 8 }}
              >
                {Platform.OS === "web" && showSearch && (
                  <TextInput
                    style={styles.inputSearch}
                    placeholder="Buscar produto..."
                    onChangeText={(text) => setSearchTerm(text)}
                    value={searchTerm}
                  />
                )}
                <TouchableOpacity onPress={() => setShowSearch(!showSearch)}>
                  <View style={styles.buttonSearch}>
                    <EvilIcons name="search" size={18} color="white" />
                  </View>
                </TouchableOpacity>
              </View>
              <TouchableOpacity onPress={() => handleCreateProduct()}>
                <View style={styles.buttonPlus}>
                  {Platform.OS === "web" && (
                    <Text style={styles.buttonText}>Adicionar Produto</Text>
                  )}
                  <AntDesign name="plus" size={16} color="white" />
                </View>
              </TouchableOpacity>
            </View>
          </View>
          <View>
            {Platform.OS !== "web" && showSearch && (
              <TextInput
                style={styles.inputSearch}
                placeholder="Buscar produto..."
                onChangeText={(text) => setSearchTerm(text)}
                value={searchTerm}
              />
            )}
          </View>
          <View>
            <ProductsComponent
              products={filterProducts()}
              onProductSelect={({ product, action }) =>
                handleProductSelect({ product, action })
              }
            />
          </View>
        </View>
      </GlobalLayout>
      {visible && (
        <ProductComponent
          visible={visible}
          product={product}
          type={type}
          onClose={() => setVisible(false)}
          onSave={() => fetchProducts()}
        />
      )}
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  containerModal: {
    backgroundColor: "white",
    padding: 20,
    width: "100%",
    height: "100%",
  },
  menu: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    height: 50,
    marginBottom: 16,
  },
  h1: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#1e40af",
  },
  buttonSearch: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#8d8d8dff",
    borderRadius: 20,
    padding: 10,
    height: 35,
    width: 35,
    gap: 8,
    boxShadow: `5px 5px 5px -5px rgba(0,0,0,0.3)`,
  },
  buttonPlus: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 4,
    backgroundColor: "#1e40af",
    borderRadius: 20,
    padding: 8,
    height: 35,
    boxShadow: `5px 5px 5px -5px rgba(0,0,0,0.3)`,
    paddingHorizontal: 10,
  },
  buttonText: {
    color: "white",
    fontSize: 12,
  },
  buttonContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 8,
  },
  inputSearch: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#9c9b9bff",
    backgroundColor: "#ffffffff",
    borderRadius: 20,
    padding: 8,
    height: 35,
    minWidth: 350,
  },
});
