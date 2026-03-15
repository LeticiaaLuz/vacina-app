import { router } from "expo-router";
import { Button, Text, View } from "react-native";

export default function Home() {
  return (
    <View style={{ padding: 20 }}>
      <Text>Sistema de Vacinação</Text>

      <Button
        title="Cadastrar vacinação"
        onPress={() => router.push("/cadastro")}
      />

      <Button title="Ver registros" onPress={() => router.push("/lista")} />
    </View>
  );
}
