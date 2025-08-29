import React, { useEffect, useState } from "react";
import { SafeAreaView, StyleSheet, Text, FlatList, ActivityIndicator, TouchableOpacity, View } from "react-native";
import TodoItem from "./components/TodoItem";
import TodoModal from "./components/TodoModal";

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingTodo, setEditingTodo] = useState(null);

  const API_URL = "http://10.0.2.2:3000/api/todo"; 

  // 1) GET - carregar tarefas
  const fetchTasks = async () => {
    try {
      const response = await fetch(API_URL);
      const data = await response.json();
      setTasks(data);
    } catch (error) {
      console.error("Erro ao buscar tarefas:", error);
    } finally {
      setLoading(false);
    }
  };

  // 2) POST - adicionar nova tarefa
  const addTask = async (title) => {
    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, completed: false }),
      });
      const newTask = await response.json();
      setTasks((prev) => [...prev, newTask]);
    } catch (error) {
      console.error("Erro ao adicionar tarefa:", error);
    }
  };

  // 3) DELETE - remover tarefa
  const deleteTask = async (id) => {
    try {
      await fetch(`${API_URL}/${id}`, { method: "DELETE" });
      setTasks((prev) => prev.filter((task) => task.id !== id));
    } catch (error) {
      console.error("Erro ao deletar tarefa:", error);
    }
  };

  // 4) PATCH - alternar concluída/não concluída
  const toggleTask = async (id, completed) => {
    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ completed: !completed }),
      });
      const updatedTask = await response.json();
      setTasks((prev) =>
        prev.map((task) => (task.id === id ? updatedTask : task))
      );
    } catch (error) {
      console.error("Erro ao atualizar tarefa:", error);
    }
  };

  // 5) Função para editar uma tarefa (usando o modal)
  const editTask = (task) => {
    setEditingTodo(task);
    setIsModalVisible(true);
  };

  // 6) Função para salvar uma nova tarefa ou uma editada
  const handleSaveTask = async (taskData) => {
    if (taskData.id) {
      // Editar tarefa existente
      try {
        const response = await fetch(`${API_URL}/${taskData.id}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ title: taskData.title }),
        });
        const updatedTask = await response.json();
        setTasks((prev) =>
          prev.map((task) => (task.id === taskData.id ? updatedTask : task))
        );
      } catch (error) {
        console.error("Erro ao atualizar tarefa:", error);
      }
    } else {
      // Adicionar nova tarefa
      await addTask(taskData.title);
    }
    setEditingTodo(null); // Limpa o estado de edição
    setIsModalVisible(false); // Fecha o modal
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <ActivityIndicator size="large" color="#0000ff" />
        <Text>Carregando tarefas...</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.header}>Minhas Tarefas</Text>
      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <TodoItem
            task={item}
            onDelete={() => deleteTask(item.id)}
            onToggle={() => toggleTask(item.id, item.completed)}
            onEdit={() => editTask(item)}
          />
        )}
      />

      {/* Botão de adicionar nova tarefa */}
      <TouchableOpacity
        style={styles.addButton}
        onPress={() => setIsModalVisible(true)}
      >
        <Text style={styles.addButtonText}>+</Text>
      </TouchableOpacity>

      {/* O Modal de adicionar/editar tarefa */}
      <TodoModal
        isVisible={isModalVisible}
        onClose={() => {
          setIsModalVisible(false);
          setEditingTodo(null); // Limpa o estado de edição ao fechar
        }}
        onSave={handleSaveTask}
        editingTodo={editingTodo}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
    paddingTop: 40,
  },
  header: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 20,
    textAlign: 'center',
  },
  addButton: {
    position: 'absolute',
    bottom: 30,
    right: 30,
    backgroundColor: '#4285F4',
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  addButtonText: {
    color: '#fff',
    fontSize: 35,
    lineHeight: 35,
  },
});