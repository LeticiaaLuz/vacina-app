import AsyncStorage from "@react-native-async-storage/async-storage";

export interface RegistroVacina {
  nome: string;
  cpf: string;
  vacina: string;
}

const CHAVE = "vacinas";

export async function salvarRegistro(dados: RegistroVacina): Promise<void> {
  try {
    const registros = await AsyncStorage.getItem(CHAVE);

    let lista: RegistroVacina[] = registros ? JSON.parse(registros) : [];

    lista.push(dados);

    await AsyncStorage.setItem(CHAVE, JSON.stringify(lista));
  } catch (error) {
    console.error("Erro ao salvar registro", error);
  }
}

export async function listarRegistros(): Promise<RegistroVacina[]> {
  try {
    const registros = await AsyncStorage.getItem(CHAVE);

    return registros ? JSON.parse(registros) : [];
  } catch (error) {
    console.error("Erro ao listar registros", error);
    return [];
  }
}

export async function limparRegistros(): Promise<void> {
  await AsyncStorage.removeItem(CHAVE);
}
