import React from "react";
import { StyleSheet, TextInput, View } from "react-native";

interface Props {
  nome: string;
  setNome: (value: string) => void;
  cpf: string;
  setCpf: (value: string) => void;
  vacina: string;
  setVacina: (value: string) => void;
}

const FormVacina: React.FC<Props> = ({
  nome,
  setNome,
  cpf,
  setCpf,
  vacina,
  setVacina,
}) => {
  return (
    <View>
      <TextInput
        style={styles.input}
        placeholder="Nome completo"
        value={nome}
        onChangeText={setNome}
      />

      <TextInput
        style={styles.input}
        placeholder="CPF"
        value={cpf}
        onChangeText={setCpf}
      />

      <TextInput
        style={styles.input}
        placeholder="Nome da vacina"
        value={vacina}
        onChangeText={setVacina}
      />
    </View>
  );
};

export default FormVacina;

const styles = StyleSheet.create({
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    marginBottom: 12,
    borderRadius: 6,
  },
});
