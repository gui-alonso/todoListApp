import React, { useState } from "react";
import { View, TextInput, Button, StyleSheet } from "react-native";

export default function AddTodo({ onAddTask }) {
  const [title, setTitle] = useState("");

  const handleAdd = () => {
    if (title.trim()) {
      onAddTask(title); 
      setTitle("");
    }
  };

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Adicionar nova tarefa"
        value={title}
        onChangeText={setTitle}
      />
      <View style={styles.buttonContainer}>
        <Button title="Adicionar" onPress={handleAdd} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "column",
    marginBottom: 20,
    marginTop: 20,
  },
  input: {
    // A propriedade `flex: 1` não funciona bem quando a `View`
    // pai usa `flexDirection: column`. Removemos a propriedade e adicionamos
    // uma altura fixa para que o campo de texto apareça.
    height: 40,
    borderBottomWidth: 1,
    borderColor: "#ccc",
    padding: 5,
    marginBottom: 10,
  },
  buttonContainer: {
    marginTop: 10,
  }
});