import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  Animated, // Importa a API de animações
  Keyboard, // API para controlar o teclado
  TouchableWithoutFeedback, // Componente para capturar toques fora do teclado
} from 'react-native';

// Obtém a altura da tela do dispositivo
const screenHeight = Dimensions.get('window').height;

// Componente para o modal de adicionar/editar tarefas
const TodoModal = ({ isVisible, onClose, onSave, editingTodo }) => {
  // Define o título inicial do campo de texto com base na tarefa em edição
  const initialTitle = editingTodo ? editingTodo.title : '';
  const [title, setTitle] = useState(initialTitle);
  // Cria um valor animado para controlar a posição vertical do modal
  const [modalPosition] = useState(new Animated.Value(screenHeight));

  // Hook que roda sempre que a visibilidade do modal ou a tarefa em edição mudam
  useEffect(() => {
    if (isVisible) {
      // Anima o modal para a posição 0 (topo da tela), fazendo-o deslizar para cima
      Animated.timing(modalPosition, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true, // Usa o driver nativo para melhor performance
      }).start();
      // Preenche o campo de texto com o título da tarefa em edição
      setTitle(editingTodo ? editingTodo.title : '');
    } else {
      // Anima o modal para fora da tela, fazendo-o deslizar para baixo
      Animated.timing(modalPosition, {
        toValue: screenHeight,
        duration: 300,
        useNativeDriver: true,
      }).start(() => setTitle('')); // Limpa o título após a animação de saída
    }
  }, [isVisible, editingTodo]);

  // Função para lidar com o salvamento da tarefa
  const handleSave = () => {
    if (title.trim() === '') {
      return; // Impede o salvamento se o título estiver vazio
    }
    // Chama a função onSave do componente pai, passando os dados da tarefa
    onSave({ id: editingTodo ? editingTodo.id : null, title });
    onClose(); // Fecha o modal
  };

  // Função para lidar com o fechamento do modal
  const handleClose = () => {
    Keyboard.dismiss(); // Fecha o teclado
    onClose();
  };

  // Se o modal não deve ser visível, não renderiza nada
  if (!isVisible) {
    return null;
  }

  return (
    // Componente para fechar o teclado ao tocar fora do campo de texto
    <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
      {/* View animada que contém o conteúdo do modal */}
      <Animated.View style={[styles.modalOverlay, { transform: [{ translateY: modalPosition }] }]}>
        <View style={styles.modalContent}>
          {/* Título do modal, que muda dependendo do modo de edição */}
          <Text style={styles.modalTitle}>{editingTodo ? 'Editar Tarefa' : 'Adicionar Tarefa'}</Text>
          {/* Campo de texto para a tarefa */}
          <TextInput
            style={styles.modalInput}
            placeholder="Digite sua tarefa..."
            value={title}
            onChangeText={setTitle}
            onSubmitEditing={handleSave} // Salva a tarefa ao pressionar 'Enter'
            autoFocus // O cursor já começa no campo
          />
          {/* Container para os botões de ação */}
          <View style={styles.buttonContainer}>
            {/* Botão para salvar */}
            <TouchableOpacity style={[styles.button, styles.saveButton]} onPress={handleSave}>
              <Text style={styles.buttonText}>Salvar</Text>
            </TouchableOpacity>
            {/* Botão para cancelar */}
            <TouchableOpacity style={[styles.button, styles.cancelButton]} onPress={handleClose}>
              <Text style={styles.buttonText}>Cancelar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Animated.View>
    </TouchableWithoutFeedback>
  );
};

// Folha de estilo do componente
const styles = StyleSheet.create({
  modalOverlay: {
    ...StyleSheet.absoluteFillObject, // Posiciona a view para preencher toda a tela
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0, 0, 0, 0.5)', // Cor de fundo semitransparente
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