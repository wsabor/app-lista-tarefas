import { useState } from "react";
import {
  StyleSheet,
  Text,
  TextInput, // [Desafio 7.1] importado para edição inline
  TouchableOpacity,
  View,
} from "react-native";
import { Task } from "../types/Task";

type TaskItemProps = {
  task: Task;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, newTitle: string) => void; // [Desafio 7.1] nova prop
};

export default function TaskItem({
  task,
  onToggle,
  onDelete,
  onEdit, // [Desafio 7.1]
}: TaskItemProps) {
  const [isEditing, setIsEditing] = useState(false); // [Desafio 7.1] controla modo de edição
  const [editText, setEditText] = useState(task.title); // [Desafio 7.1] texto sendo editado

  // [Desafio 7.1] confirma a edição ou reverte se vazio
  const handleConfirmEdit = () => {
    const trimmed = editText.trim();
    if (trimmed === "") {
      setEditText(task.title); // reverte se vazio
    } else {
      onEdit(task.id, trimmed);
    }
    setIsEditing(false);
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.content}
        onPress={() => !isEditing && onToggle(task.id)} // [Desafio 7.1] bloqueia toggle durante edição
      >
        <View
          style={[styles.checkbox, task.completed && styles.checkboxCompleted]}
        />
        {/* [Desafio 7.1] renderiza TextInput ou Text conforme o modo */}
        {isEditing ? (
          <TextInput
            style={styles.editInput}
            value={editText}
            onChangeText={setEditText}
            onSubmitEditing={handleConfirmEdit}
            onBlur={handleConfirmEdit}
            autoFocus
          />
        ) : (
          <Text style={[styles.title, task.completed && styles.titleCompleted]}>
            {task.title}
          </Text>
        )}
      </TouchableOpacity>

      {/* [Desafio 7.1] botão de editar, oculto durante a edição */}
      {!isEditing && (
        <TouchableOpacity
          style={styles.editButton}
          onPress={() => {
            setEditText(task.title);
            setIsEditing(true);
          }}
        >
          <Text style={styles.editText}>✏️</Text>
        </TouchableOpacity>
      )}

      <TouchableOpacity
        style={styles.deleteButton}
        onPress={() => onDelete(task.id)}
      >
        <Text style={styles.deleteText}>🗑️</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 8,
    marginBottom: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  content: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: "#007AFF",
    marginRight: 12,
  },
  checkboxCompleted: {
    backgroundColor: "#007AFF",
  },
  title: {
    fontSize: 16,
    color: "#333",
    flex: 1,
  },
  titleCompleted: {
    textDecorationLine: "line-through",
    color: "#999",
  },
  // [Desafio 7.1] estilo do campo de edição inline
  editInput: {
    flex: 1,
    fontSize: 16,
    color: "#333",
    borderBottomWidth: 1,
    borderBottomColor: "#007AFF",
    paddingVertical: 2,
  },
  // [Desafio 7.1] estilo do botão de editar
  editButton: {
    padding: 8,
  },
  editText: {
    fontSize: 20,
  },
  deleteButton: {
    padding: 8,
  },
  deleteText: {
    fontSize: 20,
  },
});
