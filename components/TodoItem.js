import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { MaterialIcons } from "@expo/vector-icons"; // Importa ícones do Expo

// Componente funcional que renderiza um único item da lista de tarefas
// Recebe as props 'task', 'onDelete' e 'onToggle' do componente pai (App.js)
export default function TodoItem({ task, onDelete, onToggle }) {
  return (
    // Container principal para o item da lista
    <View style={styles.item}>
      {/* Botão para alternar o estado de conclusão da tarefa */}
      <TouchableOpacity onPress={onToggle}>
        <Text
          // Aplica o estilo de riscado se a tarefa estiver concluída
          style={[
            styles.itemText,
            task.completed ? styles.completedText : {},
          ]}
        >
          {task.title}
        </Text>
      </TouchableOpacity>
      {/* Botão para deletar a tarefa */}
      <TouchableOpacity onPress={onDelete}>
        <MaterialIcons name="delete" size={24} color="red" />
      </TouchableOpacity>
    </View>
  );
}

// Folha de estilo para o componente
const styles = StyleSheet.create({
  item: {
    flexDirection: "row", // Alinha os itens horizontalmente (linha)
    alignItems: "center", // Centraliza verticalmente
    justifyContent: "space-between", // Espaça os itens para as pontas
    padding: 15,
    marginVertical: 8,
    backgroundColor: "#f9f9f9",
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#eee",
  },
  itemText: {
    fontSize: 18,
  },
  completedText: {
    textDecorationLine: "line-through", // Adiciona a linha sobre o texto
    color: "gray",
  },
});