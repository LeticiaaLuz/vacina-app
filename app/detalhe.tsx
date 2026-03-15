import React from "react";
import { StyleSheet, Text, View } from "react-native";

interface Registro {
  nome: string;
  vacina: string;
  cpf: string;
}

interface Props {
  route: {
    params: {
      registro: Registro;
    };
  };
}

const DetalheScreen: React.FC<Props> = ({ route }) => {
  const { registro } = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.text}>Nome: {registro.nome}</Text>
      <Text style={styles.text}>CPF: {registro.cpf}</Text>
      <Text style={styles.text}>Vacina: {registro.vacina}</Text>
    </View>
  );
};

export default DetalheScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  text: {
    fontSize: 18,
    marginBottom: 10,
  },
});
