// App.js
import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import TodoList from './components/TodoList';
import AddTodo from './components/AddTodo';

// Dados de exemplo para iniciar o app. Simula os dados que viriam do banco de dados.
const initialTodos = [
  { id: 1, title: 'Aprender React Native', completed: false },
  { id: 2, title: 'Construir a API de backend', completed: true },
  { id: 3, title: 'Integrar o app com a API', completed: false },
];

export default function App() {
  // useState: Um hook do React para adicionar estado a componentes funcionais.
  // 'todos' é a variável que guarda a lista.
  // 'setTodos' é a função para atualizar a lista, o que faz a tela renderizar novamente.
  const [todos, setTodos] = useState(initialTodos);
  
  // 'nextId' simula o ID que o banco de dados criaria para a próxima tarefa.
  const [nextId, setNextId] = useState(4); 

  // --- Funções de Manipulação Local (Simulando o CRUD) ---

  // addTodo: Cria uma nova tarefa e adiciona-a à lista.
  // Recebe 'title' do componente AddTodo.
  const addTodo = (title) => {
    // Cria um novo objeto de tarefa.
    const newTodo = {
      id: nextId,
      title, // A mesma coisa que 'title: title'
      completed: false,
    };
    // Atualiza o estado 'todos', mantendo as tarefas antigas e adicionando a nova.
    // O operador '...' (spread) garante que o array original não seja alterado diretamente (imutabilidade).
    setTodos([...todos, newTodo]);
    // Incrementa o próximo ID.
    setNextId(nextId + 1);
  };

  // toggleTodo: Muda o status 'completed' da tarefa.
  // Recebe o 'id' da tarefa e o novo status 'completed'.
  const toggleTodo = (id, completed) => {
    // Usa 'map' para iterar sobre a lista.
    // Se o 'id' for o da tarefa que queremos mudar, retorna um novo objeto com o status 'completed' atualizado.
    // Caso contrário, retorna a tarefa sem mudanças.
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: completed } : todo
      )
    );
  };

  // deleteTodo: Remove uma tarefa da lista.
  // Recebe o 'id' da tarefa a ser removida.
  const deleteTodo = (id) => {
    // Usa 'filter' para criar um novo array com todas as tarefas, exceto a que tem o 'id' fornecido.
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  return (
    // View: Componente básico que atua como um contêiner (como uma 'div' no HTML).
    // Aqui, ele envolve todo o conteúdo da tela.
    <View style={styles.container}>
      <Text style={styles.heading}>Minha Lista de Tarefas</Text>
      
      {/* Componente para adicionar tarefa.
          A prop 'onAdd' é uma função que ele vai chamar. */}
      <AddTodo onAdd={addTodo} />
      
      {/* Componente para exibir a lista.
          As props 'todos', 'onToggle' e 'onDelete' são passadas para ele. */}
      <TodoList todos={todos} onToggle={toggleTodo} onDelete={deleteTodo} />
    </View>
  );
}

// StyleSheet.create: Cria um objeto de estilos otimizado.
const styles = StyleSheet.create({
  container: {
    flex: 1, // Ocupa todo o espaço disponível.
    backgroundColor: '#F5F5F5',
    padding: 20,
    paddingTop: 50, // Espaçamento no topo para evitar a barra de status do celular.
  },
  heading: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
});