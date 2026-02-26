import { useState } from "react";
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from "react-native"; // [Desafio 7.2] TouchableOpacity adicionado
import TaskInput from "../components/TaskInput";
import TaskItem from "../components/TaskItem";
import { Task } from "../types/Task";

// [Desafio 7.2] tipo para os filtros disponíveis
type Filter = "all" | "completed" | "pending";

export default function Home() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [filter, setFilter] = useState<Filter>("all"); // [Desafio 7.2] estado do filtro atual

  // Adicionar nova tarefa
  const handleAddTask = (title: string) => {
    const newTask: Task = {
      id: Date.now().toString(),
      title: title,
      completed: false,
    };
    setTasks([...tasks, newTask]);
  };

  // Marcar tarefa como concluída/não concluída
  const handleToggleTask = (id: string) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task,
      ),
    );
  };

  // Deletar tarefa
  const handleDeleteTask = (id: string) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  // [Desafio 7.1] Editar tarefa
  const handleEditTask = (id: string, newTitle: string) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, title: newTitle } : task,
      ),
    );
  };

  // Contadores
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter((task) => task.completed).length;

  // [Desafio 7.2] filtra o array conforme o filtro selecionado
  const filteredTasks = tasks.filter((task) => {
    if (filter === "completed") return task.completed;
    if (filter === "pending") return !task.completed;
    return true; // "all"
  });

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Minhas Tarefas</Text>
        <Text style={styles.counter}>
          {completedTasks} de {totalTasks} concluídas
        </Text>
      </View>

      <TaskInput onAddTask={handleAddTask} />

      {/* [Desafio 7.2] botões de filtro */}
      <View style={styles.filterContainer}>
        {(["all", "completed", "pending"] as Filter[]).map((f) => (
          <TouchableOpacity
            key={f}
            style={[styles.filterButton, filter === f && styles.filterButtonActive]}
            onPress={() => setFilter(f)}
          >
            <Text style={[styles.filterText, filter === f && styles.filterTextActive]}>
              {f === "all" ? "Todas" : f === "completed" ? "Concluídas" : "Pendentes"}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <FlatList
        data={filteredTasks} // [Desafio 7.2] usa array filtrado
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TaskItem
            task={item}
            onToggle={handleToggleTask}
            onDelete={handleDeleteTask}
            onEdit={handleEditTask} // [Desafio 7.1]
          />
        )}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>
              Nenhuma tarefa ainda.{"\n"}
              Adicione uma para começar! 📝
            </Text>
          </View>
        }
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
    padding: 20,
  },
  header: {
    marginBottom: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 8,
  },
  counter: {
    fontSize: 16,
    color: "#666",
  },
  // [Desafio 7.2] estilos dos filtros
  filterContainer: {
    flexDirection: "row",
    gap: 8,
    marginBottom: 16,
  },
  filterButton: {
    flex: 1,
    paddingVertical: 8,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#007AFF",
    alignItems: "center",
  },
  filterButtonActive: {
    backgroundColor: "#007AFF",
  },
  filterText: {
    fontSize: 13,
    color: "#007AFF",
    fontWeight: "500",
  },
  filterTextActive: {
    color: "#fff",
  },
  emptyContainer: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 40,
  },
  emptyText: {
    fontSize: 16,
    color: "#999",
    textAlign: "center",
    lineHeight: 24,
  },
});
