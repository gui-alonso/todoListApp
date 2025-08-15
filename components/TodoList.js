// components/TodoList.js
import React from 'react';
import { FlatList, StyleSheet } from 'react-native';
import TodoItem from './TodoItem';

const TodoList = ({ todos, onToggle, onDelete }) => {
  return (
    // FlatList: Componente otimizado para renderizar listas grandes de dados.
    // Ele renderiza apenas os itens visíveis na tela, economizando memória.
    <FlatList
      data={todos} // A lista de dados que ele deve renderizar.
      renderItem={({ item }) => (
        // 'renderItem' é a função que diz como cada item da lista deve ser renderizado.
        // Chamamos o componente TodoItem para cada tarefa.
        <TodoItem
          todo={item}
          onToggle={onToggle}
          onDelete={onDelete}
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