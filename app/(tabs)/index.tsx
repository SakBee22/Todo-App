import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { useEffect, useState } from "react";
import {
  FlatList,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

// Todo interface
interface Todo {
  id: string;
  task: string;
  addedBy: string;
}

export default function HomeScreen() {
  const [task, setTask] = useState<string>("");
  const [addedBy, setAddedBy] = useState<string>("");
  const [todos, setTodos] = useState<Todo[]>([]);

  // Load saved todos on start
  useEffect(() => {
    const loadTodos = async () => {
      const stored = await AsyncStorage.getItem("todos");
      if (stored) setTodos(JSON.parse(stored) as Todo[]);
    };
    loadTodos();
  }, []);

  // Save todos
  const saveTodos = async (newTodos: Todo[]) => {
    await AsyncStorage.setItem("todos", JSON.stringify(newTodos));
  };

  // Add todo
  const addTodo = () => {
    if (!task.trim() || !addedBy.trim()) return;

    const newTodo: Todo = {
      id: Date.now().toString(),
      task,
      addedBy,
    };

    const updated = [...todos, newTodo];
    setTodos(updated);
    saveTodos(updated);

    setTask("");
    setAddedBy("");
  };

  // Delete todo
  const deleteTodo = (id: string) => {
    const filtered = todos.filter((item) => item.id !== id);
    setTodos(filtered);
    saveTodos(filtered);
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <Text style={styles.title}>Todo App</Text>

      <TextInput
        placeholder="Todo Task"
        style={styles.input}
        value={task}
        onChangeText={setTask}
      />

      <TextInput
        placeholder="Added By"
        style={styles.input}
        value={addedBy}
        onChangeText={setAddedBy}
      />

      <TouchableOpacity style={styles.addBtn} onPress={addTodo}>
        <Text style={styles.addBtnText}>Add Todo</Text>
      </TouchableOpacity>

      <FlatList
        data={todos}
        keyExtractor={(item) => item.id}
        style={{ width: "100%", marginTop: 20 }}
        renderItem={({ item }) => (
          <View style={styles.todoItem}>
            <View>
              <Text style={styles.todoTask}>{item.task}</Text>
              <Text style={styles.todoBy}>Added by: {item.addedBy}</Text>
            </View>

            <TouchableOpacity
              style={styles.deleteBtn}
              onPress={() => deleteTodo(item.id)}
            >
              <Text style={styles.deleteText}>Delete</Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </KeyboardAvoidingView>
  );
}

// ==========================
// STYLES
// ==========================
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#F5F8FA",
    alignItems: "center",
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
    marginBottom: 20,
    color: "#333",
  },
  input: {
    width: "100%",
    backgroundColor: "#fff",
    padding: 14,
    borderRadius: 10,
    borderColor: "#ddd",
    borderWidth: 1,
    marginVertical: 8,
    fontSize: 16,
  },
  addBtn: {
    backgroundColor: "#1E90FF",
    paddingVertical: 14,
    width: "100%",
    borderRadius: 10,
    alignItems: "center",
    marginTop: 5,
  },
  addBtnText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "600",
  },
  todoItem: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#eee",
  },
  todoTask: {
    fontSize: 16,
    fontWeight: "700",
    color: "#333",
  },
  todoBy: {
    fontSize: 14,
    color: "#666",
  },
  deleteBtn: {
    backgroundColor: "#ff4d4d",
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 8,
  },
  deleteText: {
    color: "#fff",
    fontWeight: "600",
  },
});
