// components/TodoList.js

import React from 'react';
import { FlatList, StyleSheet } from 'react-native';
import TodoItem from './TodoItem'; // O nome do arquivo foi corrigido para 'TodoItem'

// Adicionamos a prop 'onEdit' aqui.
const TodoList = ({ todos, onToggle, onDelete, onEdit }) => {
  return (
    // FlatList: Componente otimizado para renderizar listas grandes de dados.
    // Ele renderiza apenas os itens visíveis na tela, economizando memória.
    <FlatList
      data={todos} // A lista de dados que ele deve renderizar.
      renderItem={({ item }) => (
        // 'renderItem' é a função que diz como cada item da lista deve ser renderizado.
        // Agora passamos a nova prop 'onEdit' para o componente filho.
        <TodoItem
          todo={item}
          onToggle={onToggle}
          onDelete={onDelete}
          onEdit={onEdit} // A nova prop para editar a tarefa.
        />
      )}
      // 'keyExtractor' é uma função para extrair uma chave única para cada item, o que melhora o desempenho.
      keyExtractor={item => item.id.toString()}
      style={styles.list}
    />
  );
};

const styles = StyleSheet.create({
  list: {
    flex: 1,
  },
});

export default TodoList;
