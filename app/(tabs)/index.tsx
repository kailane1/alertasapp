import React from "react";
import { View, Text, Button, Alert, StyleSheet } from "react-native";

export default function Index() {
  const exibirAlerta = () => {
    const tipo = Math.floor(Math.random() * 3); // 0,1,2
    if (tipo === 0) {
      console.log("🟢 Alerta simples exibido");
      Alert.alert("Alerta simples", "Este é um alerta com apenas um botão.", [
        { text: "OK" }
      ]);
    } else if (tipo === 1) {
      console.log("🟡 Alerta de confirmação exibido");
      Alert.alert(
        "Confirmação",
        "Deseja realmente continuar?",
        [
          { text: "Cancelar", style: "cancel" },
          { text: "OK", onPress: () => console.log("Usuário confirmou!") }
        ],
        { cancelable: false }
      );
    } else {
      console.log("🔵 Alerta com três opções exibido");
      Alert.alert(
        "Três opções",
        "Escolha uma das opções abaixo:",
        [
          { text: "Opção 1", onPress: () => console.log("Opção 1 escolhida") },
          { text: "Opção 2", onPress: () => console.log("Opção 2 escolhida") },
          { text: "Cancelar", style: "cancel" }
        ],
        { cancelable: true }
      );
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Desafio — Alertas Dinâmicos</Text>
      <Button title="Exibir Alerta" onPress={exibirAlerta} color="#6200EE" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", padding: 20, backgroundColor: "#EDE7F6" },
  title: { fontSize: 20, fontWeight: "700", marginBottom: 20 }
});
