// components/TodoItem.js

import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

const TodoItem = ({ todo, onToggle, onDelete, onEdit }) => {
  return (
    // TouchableOpacity: Agora todo o item é clicável para abrir o modal de edição.
    <TouchableOpacity onPress={() => onEdit(todo)} style={styles.item}>
      {/* Container para a bolinha e o título */}
      <View style={styles.leftContainer}>
        {/* TouchableOpacity para a bolinha (muda o status de concluído) */}
        <TouchableOpacity onPress={() => onToggle(todo.id, !todo.completed)}>
          {/* A bolinha! O estilo dela muda se a tarefa estiver concluída. */}
          <View
            style={[
              styles.circle,
              todo.completed ? styles.circleCompleted : styles.circlePending,
            ]}
          />
        </TouchableOpacity>
        {/* Renderiza o título da tarefa. */}
        <Text style={styles.title}>{todo.title}</Text>
      </View>

      {/* Botão de deletar */}
      <TouchableOpacity onPress={() => onDelete(todo.id)}>
        <Text style={styles.deleteButton}>X</Text>
      </TouchableOpacity>
    </TouchableOpacity>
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
  leftContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flexShrink: 1, // Permite que o texto quebre a linha se for muito longo
  },
  title: {
    fontSize: 18,
    marginLeft: 10,
    flexWrap: 'wrap',
  },
  circle: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: 'red',
  },
  circleCompleted: {
    backgroundColor: 'red',
  },
  circlePending: {
    backgroundColor: 'transparent',
  },
  deleteButton: {
    color: 'red',
    fontWeight: 'bold',
    fontSize: 18,
  },
});

export default TodoItem;
