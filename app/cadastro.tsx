import React, { useState } from "react";
import {
    Alert,
    Button,
    ScrollView,
    StyleSheet,
    TextInput
} from "react-native";

const CadastroScreen: React.FC = () => {
  const [nome, setNome] = useState<string>("");
  const [cpf, setCpf] = useState<string>("");
  const [telefone, setTelefone] = useState<string>("");
  const [vacina, setVacina] = useState<string>("");

  const salvar = () => {
    if (!nome || !cpf || !vacina) {
      Alert.alert("Erro", "Preencha todos os campos obrigatórios");
      return;
    }

    Alert.alert("Sucesso", "Cadastro salvo");
  };

  return (
    <ScrollView style={styles.container}>
      <TextInput
        placeholder="Nome completo"
        value={nome}
        onChangeText={setNome}
        style={styles.input}
      />

      <TextInput
        placeholder="CPF"
        value={cpf}
        onChangeText={setCpf}
        style={styles.input}
      />

      <TextInput
        placeholder="Telefone"
        value={telefone}
        onChangeText={setTelefone}
        style={styles.input}
      />

      <TextInput
        placeholder="Nome da vacina"
        value={vacina}
        onChangeText={setVacina}
        style={styles.input}
      />

      <Button title="Salvar cadastro" onPress={salvar} />
    </ScrollView>
  );
};

export default CadastroScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    marginBottom: 12,
    borderRadius: 5,
  },
});
