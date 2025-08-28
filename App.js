// App.js

import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity } from 'react-native';
import TodoList from './components/TodoList';
import TodoModal from './components/TodoModal'; // Importamos o novo componente de modal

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

  // Novos estados para o modal
  const [isModalVisible, setIsModalVisible] = useState(false); // Controla a visibilidade do modal
  const [editingTodo, setEditingTodo] = useState(null); // Armazena a tarefa que está sendo editada

  // --- Funções de Manipulação Local (Simulando o CRUD) ---

  // handleSaveTodo: Lida com a criação e edição de tarefas.
  const handleSaveTodo = ({ id, title }) => {
    if (id) {
      // Se a tarefa tem um ID, estamos editando.
      setTodos(
        todos.map((todo) =>
          todo.id === id ? { ...todo, title } : todo
        )
      );
    } else {
      // Se não tem ID, estamos criando uma nova tarefa.
      const newTodo = {
        id: nextId,
        title,
        completed: false,
      };
      setTodos([...todos, newTodo]);
      setNextId(nextId + 1);
    }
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

  // handleEditTodo: Prepara a tarefa para ser editada e abre o modal.
  const handleEditTodo = (todo) => {
    setEditingTodo(todo);
    setIsModalVisible(true);
  };

  // handleAddTodo: Abre o modal para adicionar uma nova tarefa.
  const handleAddTodo = () => {
    setEditingTodo(null); // Limpa a tarefa de edição para que o modal saiba que é uma nova tarefa.
    setIsModalVisible(true);
  };

  return (
    // SafeAreaView: Para garantir que o conteúdo não se sobreponha à barra de status (notch) no iOS.
    <SafeAreaView style={styles.container}>
      <Text style={styles.heading}>Minha Lista de Tarefas</Text>

      {/* Componente para exibir a lista. Agora passamos a função 'onEdit' */}
      <TodoList
        todos={todos}
        onToggle={toggleTodo}
        onDelete={deleteTodo}
        onEdit={handleEditTodo}
      />

      {/* Aqui está a mudança! Só renderizamos o botão de adicionar se o modal não estiver visível.
        A negação '!' do 'isModalVisible' faz com que ele apareça apenas quando o modal está fechado.
      */}
      {!isModalVisible && (
        <TouchableOpacity
          style={styles.addButton}
          onPress={handleAddTodo}
        >
          <Text style={styles.addButtonText}>+</Text>
        </TouchableOpacity>
      )}

      {/* O nosso novo componente de modal.
          Ele recebe o estado de visibilidade e as funções de manipulação. */}
      <TodoModal
        isVisible={isModalVisible}
        onClose={() => setIsModalVisible(false)}
        onSave={handleSaveTodo}
        editingTodo={editingTodo}
      />
    </SafeAreaView>
  );
}

// StyleSheet.create: Cria um objeto de estilos otimizado.
const styles = StyleSheet.create({
  container: {
    flex: 1, // Ocupa todo o espaço disponível.
    backgroundColor: '#F5F5F5',
    padding: 20,
  },
  heading: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
    color: '#333',
  },
  addButton: {
    position: 'absolute',
    bottom: 30,
    right: 30,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#4285F4',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 5, // Sombra para Android
    shadowColor: '#000', // Sombra para iOS
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  addButtonText: {
    color: '#fff',
    fontSize: 30,
    lineHeight: 30,
    fontWeight: 'bold',
  },
});