// components/TodoModal.js

import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  Animated, // Importamos a API de animações
  Keyboard,
  TouchableWithoutFeedback,
} from 'react-native';

const screenHeight = Dimensions.get('window').height;

const TodoModal = ({ isVisible, onClose, onSave, editingTodo }) => {
  // 'initialTitle' será o título da tarefa sendo editada ou uma string vazia para uma nova tarefa.
  const initialTitle = editingTodo ? editingTodo.title : '';
  const [title, setTitle] = useState(initialTitle);
  const [modalPosition] = useState(new Animated.Value(screenHeight)); // Inicia o modal fora da tela, na parte de baixo.

  // 'useEffect' é um hook que roda quando o componente é montado ou quando suas dependências mudam.
  useEffect(() => {
    if (isVisible) {
      // Quando o modal se torna visível, animamos a posição para 0, fazendo-o deslizar para cima.
      Animated.timing(modalPosition, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true, // Use o driver nativo para melhor performance
      }).start();
      // Se estamos editando, o título é preenchido. Se não, o campo fica vazio.
      setTitle(editingTodo ? editingTodo.title : '');
    } else {
      // Quando o modal não está visível, animamos a posição para fora da tela.
      Animated.timing(modalPosition, {
        toValue: screenHeight,
        duration: 300,
        useNativeDriver: true,
      }).start(() => setTitle('')); // Limpa o título após a animação de saída.
    }
  }, [isVisible, editingTodo]);

  // handleSave: Chamado quando o botão "Salvar" é pressionado.
  const handleSave = () => {
    // Verificamos se o título não está vazio.
    if (title.trim() === '') {
      return;
    }
    // 'onSave' é a função que passamos do App.js.
    // Passamos o 'id' se estivermos editando, caso contrário, passamos `null` para uma nova tarefa.
    onSave({ id: editingTodo ? editingTodo.id : null, title });
    onClose(); // Fecha o modal.
  };

  const handleClose = () => {
    // Fecha o modal e limpa o teclado
    Keyboard.dismiss();
    onClose();
  };

  // Se o modal não deve ser visível, não renderizamos nada.
  if (!isVisible) {
    return null;
  }

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
      {/* O componente Animated.View permite que a animação seja aplicada. */}
      <Animated.View style={[styles.modalOverlay, { transform: [{ translateY: modalPosition }] }]}>
        <View style={styles.modalContent}>
          <Text style={styles.modalTitle}>{editingTodo ? 'Editar Tarefa' : 'Adicionar Tarefa'}</Text>
          <TextInput
            style={styles.modalInput}
            placeholder="Digite sua tarefa..."
            value={title}
            onChangeText={setTitle}
            onSubmitEditing={handleSave} // Salva a tarefa ao pressionar 'Enter'
            autoFocus // O cursor já começa no campo
          />
          <View style={styles.buttonContainer}>
            <TouchableOpacity style={[styles.button, styles.saveButton]} onPress={handleSave}>
              <Text style={styles.buttonText}>Salvar</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.button, styles.cancelButton]} onPress={handleClose}>
              <Text style={styles.buttonText}>Cancelar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Animated.View>
    </TouchableWithoutFeedback>
  );
};

const styles = StyleSheet.create({
  modalOverlay: {
    ...StyleSheet.absoluteFillObject, // Preenche toda a tela
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalContent: {
    backgroundColor: '#fff',
    padding: 20,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },
  modalTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 15,
    textAlign: 'center',
  },
  modalInput: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 15,
    fontSize: 18,
    marginBottom: 20,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  button: {
    flex: 1,
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
  },
  saveButton: {
    backgroundColor: '#4285F4',
    marginRight: 10,
  },
  cancelButton: {
    backgroundColor: '#ccc',
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
});

export default TodoModal;