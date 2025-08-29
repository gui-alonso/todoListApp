import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  Animated,
  Keyboard,
  TouchableWithoutFeedback,
} from 'react-native';

const screenHeight = Dimensions.get('window').height;

const TodoModal = ({ isVisible, onClose, onSave, editingTodo }) => {
  const initialTitle = editingTodo ? editingTodo.title : '';
  const [title, setTitle] = useState(initialTitle);
  const [modalPosition] = useState(new Animated.Value(screenHeight));

  useEffect(() => {
    if (isVisible) {
      Animated.timing(modalPosition, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }).start();
      setTitle(editingTodo ? editingTodo.title : '');
    } else {
      Animated.timing(modalPosition, {
        toValue: screenHeight,
        duration: 300,
        useNativeDriver: true,
      }).start(() => setTitle(''));
    }
  }, [isVisible, editingTodo]);

  const handleSave = () => {
    if (title.trim() === '') {
      return;
    }
    onSave({ id: editingTodo ? editingTodo.id : null, title });
    onClose();
  };

  const handleClose = () => {
    Keyboard.dismiss();
    onClose();
  };

  if (!isVisible) {
    return null;
  }

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
      <Animated.View style={[styles.modalOverlay, { transform: [{ translateY: modalPosition }] }]}>
        <View style={styles.modalContent}>
          <Text style={styles.modalTitle}>{editingTodo ? 'Editar Tarefa' : 'Adicionar Tarefa'}</Text>
          <TextInput
            style={styles.modalInput}
            placeholder="Digite sua tarefa..."
            value={title}
            onChangeText={setTitle}
            onSubmitEditing={handleSave}
            autoFocus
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
    ...StyleSheet.absoluteFillObject,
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
