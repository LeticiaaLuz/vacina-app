import React from "react";
import { FlatList, StyleSheet, Text, View } from "react-native";

interface Registro {
  id: string;
  nome: string;
  vacina: string;
}

const ListaScreen: React.FC = () => {
  const dados: Registro[] = [
    { id: "1", nome: "Maria", vacina: "Covid-19" },
    { id: "2", nome: "João", vacina: "Influenza" },
  ];

  return (
    <View style={styles.container}>
      <FlatList
        data={dados}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Text style={styles.item}>
            {item.nome} - {item.vacina}
          </Text>
        )}
      />
    </View>
  );
};

export default ListaScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  item: {
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#ddd",
  },
});
