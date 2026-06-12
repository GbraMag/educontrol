import { useCallback, useEffect, useState } from "react";
import {
  Alert,
  FlatList,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { router, useLocalSearchParams } from "expo-router";

import {
  createMateria,
  deleteMateria,
  getMateriasByConcurso,
  Materia,
  updateMateria,
} from "../../database/materiasRepository";

import { styles } from "./styles";

export function MateriasScreen() {
  const { concursoId, concursoName } = useLocalSearchParams();

  const [name, setName] = useState("");
  const [materias, setMaterias] = useState<Materia[]>([]);
  const [editingMateriaId, setEditingMateriaId] = useState<number | null>(null);

  const concursoIdNumber = Number(concursoId);
  const totalMaterias = materias.length;

  const loadMaterias = useCallback(() => {
    const data = getMateriasByConcurso(concursoIdNumber);
    setMaterias(data);
  }, [concursoIdNumber]);

  function handleSaveMateria() {
    if (name.trim() === "") {
      Alert.alert("Atenção", "Digite o nome da matéria.");
      return;
    }

    if (editingMateriaId) {
      updateMateria(editingMateriaId, name.trim());
      setEditingMateriaId(null);
    } else {
      createMateria(concursoIdNumber, name.trim());
    }

    setName("");
    loadMaterias();
  }

  function handleStartEditMateria(materia: Materia) {
    setName(materia.name);
    setEditingMateriaId(materia.id);
  }

  function handleCancelEditMateria() {
    setName("");
    setEditingMateriaId(null);
  }

  function handleDeleteMateria(id: number) {
    Alert.alert(
      "Excluir matéria",
      "Deseja realmente excluir esta matéria? As tarefas e revisões também serão excluídas.",
      [
        {
          text: "Cancelar",
          style: "cancel",
        },
        {
          text: "Excluir",
          style: "destructive",
          onPress: () => {
            deleteMateria(id);
            loadMaterias();
          },
        },
      ]
    );
  }

  function handleOpenTarefas(materia: Materia) {
    router.push({
      pathname: "/tarefas/[materiaId]" as any,
      params: {
        materiaId: String(materia.id),
        materiaName: materia.name,
      },
    });
  }

  useEffect(() => {
    loadMaterias();
  }, [loadMaterias]);

  return (
    <View style={styles.container}>
      <FlatList
        data={materias}
        keyExtractor={(item) => String(item.id)}
        contentContainerStyle={styles.list}
        ListHeaderComponent={
          <>
            <Text style={styles.logo}>EduControl</Text>
            <Text style={styles.title}>Matérias</Text>
            <Text style={styles.subtitle}>Concurso: {String(concursoName)}</Text>

            <View style={styles.summaryCard}>
              <Text style={styles.summaryTitle}>Resumo do concurso</Text>

              <View style={styles.summaryRow}>
                <View style={styles.summaryItem}>
                  <Text style={styles.summaryValue}>{totalMaterias}</Text>
                  <Text style={styles.summaryLabel}>Matérias</Text>
                </View>
              </View>
            </View>

            <View style={styles.formCard}>
              <Text style={styles.formTitle}>
                {editingMateriaId ? "Editar matéria" : "Nova matéria"}
              </Text>

              <TextInput
                style={styles.input}
                placeholder="Nome da matéria"
                placeholderTextColor="#9CA3AF"
                value={name}
                onChangeText={setName}
              />

              <TouchableOpacity style={styles.button} onPress={handleSaveMateria}>
                <Text style={styles.buttonText}>
                  {editingMateriaId ? "Salvar alteração" : "Adicionar matéria"}
                </Text>
              </TouchableOpacity>

              {editingMateriaId && (
                <TouchableOpacity
                  style={styles.cancelButton}
                  onPress={handleCancelEditMateria}
                >
                  <Text style={styles.cancelButtonText}>Cancelar edição</Text>
                </TouchableOpacity>
              )}
            </View>

            <Text style={styles.sectionTitle}>Matérias cadastradas</Text>
          </>
        }
        ListEmptyComponent={
          <Text style={styles.emptyText}>Nenhuma matéria cadastrada ainda.</Text>
        }
        renderItem={({ item }) => (
          <View style={styles.card}>
            <TouchableOpacity
              style={styles.cardContent}
              onPress={() => handleOpenTarefas(item)}
            >
              <Text style={styles.cardTitle}>{item.name}</Text>
              <Text style={styles.cardSubtitle}>
                Toque para visualizar tarefas
              </Text>
            </TouchableOpacity>

            <View style={styles.cardActions}>
              <TouchableOpacity
                style={styles.editButton}
                onPress={() => handleStartEditMateria(item)}
              >
                <Text style={styles.editButtonText}>Editar</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.deleteButton}
                onPress={() => handleDeleteMateria(item.id)}
              >
                <Text style={styles.deleteButtonText}>Excluir</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />
    </View>
  );
}