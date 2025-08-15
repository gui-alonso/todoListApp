// components/TodoItem.js
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

const TodoItem = ({ todo, onToggle, onDelete }) => {
  return (
    <View style={styles.item}>
      {/* TouchableOpacity: Componente que torna qualquer elemento clicável.
          Dá um feedback visual quando é pressionado. */}
      <TouchableOpacity onPress={() => onToggle(todo.id, !todo.completed)}>
        {/* Renderiza o título da tarefa. O estilo muda se a tarefa estiver concluída. */}
        <Text style={todo.completed ? styles.titleCompleted : styles.title}>
          {todo.title}
        </Text>
      </TouchableOpacity>
      
      {/* Botão de deletar */}
      <TouchableOpacity onPress={() => onDelete(todo.id)}>
        <Text style={styles.deleteButton}>X</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  item: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 15,
    marginVertical: 8,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3, // Sombra para Android
  },
  title: {
    fontSize: 18,
  },
  titleCompleted: {
    fontSize: 18,
    textDecorationLine: 'line-through', // Adiciona uma linha sobre o texto.
    color: 'gray',
  },
  deleteButton: {
    color: 'red',
    fontWeight: 'bold',
    fontSize: 18,
  },
});

export default TodoItem;