// components/AddTodo.js
import React, { useState } from 'react';
import { View, TextInput, TouchableOpacity, Text, StyleSheet } from 'react-native';

const AddTodo = ({ onAdd }) => {
  // 'title' armazena o texto digitado pelo usuário.
  const [title, setTitle] = useState('');

  // handlePress: Função chamada quando o botão é pressionado.
  const handlePress = () => {
    // 'trim()' remove espaços em branco no início e no fim.
    if (title.trim()) {
      // Chama a função 'onAdd' que veio do App.js.
      onAdd(title);
      // Limpa o campo de texto.
      setTitle('');
    }
  };

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Adicionar nova tarefa..."
        value={title} // O valor do campo de texto é controlado pelo estado 'title'.
        onChangeText={setTitle} // Quando o texto muda, o estado 'title' é atualizado.
      />
      <TouchableOpacity style={styles.button} onPress={handlePress}>
        <Text style={styles.buttonText}>Adicionar</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row', // Alinha os itens em uma linha (horizontalmente).
    marginBottom: 20,
  },
  input: {
    flex: 1, // Ocupa todo o espaço restante.
    borderWidth: 1,
    borderColor: '#ccc',
    backgroundColor: '#fff',
    padding: 10,
    borderRadius: 5,
    marginRight: 10,
  },
  button: {
    backgroundColor: '#4285F4',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 5,
    paddingHorizontal: 15,
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});

export default AddTodo;