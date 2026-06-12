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
  concluirTarefa,
  createTarefa,
  deleteTarefa,
  getTarefasByMateria,
  reabrirTarefa,
  Tarefa,
  updateTarefa,
} from "../../database/tarefasRepository";

import { styles } from "./styles";

type FiltroTarefa = "todas" | "pendentes" | "concluidas";

export function TarefasScreen() {
  const { materiaId, materiaName } = useLocalSearchParams();

  const [title, setTitle] = useState("");
  const [tarefas, setTarefas] = useState<Tarefa[]>([]);
  const [editingTarefaId, setEditingTarefaId] = useState<number | null>(null);
  const [filtro, setFiltro] = useState<FiltroTarefa>("todas");

  const materiaIdNumber = Number(materiaId);

  const totalTarefas = tarefas.length;
  const tarefasConcluidas = tarefas.filter(
    (item) => item.status === "concluida"
  ).length;
  const tarefasPendentes = tarefas.filter(
    (item) => item.status !== "concluida"
  ).length;

  const tarefasFiltradas = tarefas.filter((item) => {
    if (filtro === "pendentes") {
      return item.status !== "concluida";
    }

    if (filtro === "concluidas") {
      return item.status === "concluida";
    }

    return true;
  });

  const loadTarefas = useCallback(() => {
    const data = getTarefasByMateria(materiaIdNumber);
    setTarefas(data);
  }, [materiaIdNumber]);

  function handleSaveTarefa() {
    if (title.trim() === "") {
      Alert.alert("Atenção", "Digite o título da tarefa.");
      return;
    }

    if (editingTarefaId) {
      updateTarefa(editingTarefaId, title.trim());
      setEditingTarefaId(null);
    } else {
      createTarefa(materiaIdNumber, title.trim());
    }

    setTitle("");
    loadTarefas();
  }

  function handleConcluirTarefa(id: number) {
    concluirTarefa(id);
    loadTarefas();
  }

  function handleReabrirTarefa(id: number) {
    Alert.alert(
      "Reabrir tarefa",
      "Deseja reabrir esta tarefa? As revisões geradas para ela serão removidas.",
      [
        {
          text: "Cancelar",
          style: "cancel",
        },
        {
          text: "Reabrir",
          onPress: () => {
            reabrirTarefa(id);
            loadTarefas();
          },
        },
      ]
    );
  }

  function handleStartEditTarefa(tarefa: Tarefa) {
    setTitle(tarefa.title);
    setEditingTarefaId(tarefa.id);
  }

  function handleCancelEditTarefa() {
    setTitle("");
    setEditingTarefaId(null);
  }

  function handleDeleteTarefa(id: number) {
    Alert.alert(
      "Excluir tarefa",
      "Deseja realmente excluir esta tarefa?",
      [
        {
          text: "Cancelar",
          style: "cancel",
        },
        {
          text: "Excluir",
          style: "destructive",
          onPress: () => {
            deleteTarefa(id);
            loadTarefas();
          },
        },
      ]
    );
  }

  function handleOpenRevisoes() {
    router.push({
      pathname: "/revisoes/[materiaId]" as any,
      params: {
        materiaId: String(materiaId),
        materiaName: String(materiaName),
      },
    });
  }

  function handleOpenDesempenho() {
    router.push({
      pathname: "/desempenho/[materiaId]" as any,
      params: {
        materiaId: String(materiaId),
        materiaName: String(materiaName),
      },
    });
  }

  useEffect(() => {
    loadTarefas();
  }, [loadTarefas]);

  return (
    <View style={styles.container}>
      <FlatList
        data={tarefasFiltradas}
        keyExtractor={(item) => String(item.id)}
        contentContainerStyle={styles.list}
        ListHeaderComponent={
          <>
            <Text style={styles.logo}>EduControl</Text>
            <Text style={styles.title}>Tarefas</Text>
            <Text style={styles.subtitle}>Matéria: {String(materiaName)}</Text>

            <View style={styles.summaryCard}>
              <Text style={styles.summaryTitle}>Resumo da matéria</Text>

              <View style={styles.summaryRow}>
                <View style={styles.summaryItem}>
                  <Text style={styles.summaryValue}>{totalTarefas}</Text>
                  <Text style={styles.summaryLabel}>Total</Text>
                </View>

                <View style={styles.summaryItem}>
                  <Text style={styles.summaryValue}>{tarefasConcluidas}</Text>
                  <Text style={styles.summaryLabel}>Concluídas</Text>
                </View>

                <View style={styles.summaryItem}>
                  <Text style={styles.summaryValue}>{tarefasPendentes}</Text>
                  <Text style={styles.summaryLabel}>Pendentes</Text>
                </View>
              </View>
            </View>

            <View style={styles.formCard}>
              <Text style={styles.formTitle}>
                {editingTarefaId ? "Editar tarefa" : "Nova tarefa"}
              </Text>

              <TextInput
                style={styles.input}
                placeholder="Título da tarefa"
                placeholderTextColor="#9CA3AF"
                value={title}
                onChangeText={setTitle}
              />

              <TouchableOpacity style={styles.button} onPress={handleSaveTarefa}>
                <Text style={styles.buttonText}>
                  {editingTarefaId ? "Salvar alteração" : "Adicionar tarefa"}
                </Text>
              </TouchableOpacity>

              {editingTarefaId && (
                <TouchableOpacity
                  style={styles.cancelButton}
                  onPress={handleCancelEditTarefa}
                >
                  <Text style={styles.cancelButtonText}>Cancelar edição</Text>
                </TouchableOpacity>
              )}
            </View>

            <View style={styles.actionsCard}>
              <Text style={styles.actionsTitle}>Ações da matéria</Text>

              <View style={styles.actionsRow}>
                <TouchableOpacity
                  style={styles.secondaryButton}
                  onPress={handleOpenRevisoes}
                >
                  <Text style={styles.secondaryButtonText}>Revisões</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.secondaryButton}
                  onPress={handleOpenDesempenho}
                >
                  <Text style={styles.secondaryButtonText}>Desempenho</Text>
                </TouchableOpacity>
              </View>
            </View>

            <Text style={styles.sectionTitle}>Tarefas cadastradas</Text>

            <View style={styles.filterRow}>
              <TouchableOpacity
                style={[
                  styles.filterButton,
                  filtro === "todas" && styles.filterButtonActive,
                ]}
                onPress={() => setFiltro("todas")}
              >
                <Text
                  style={[
                    styles.filterButtonText,
                    filtro === "todas" && styles.filterButtonTextActive,
                  ]}
                >
                  Todas
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[
                  styles.filterButton,
                  filtro === "pendentes" && styles.filterButtonActive,
                ]}
                onPress={() => setFiltro("pendentes")}
              >
                <Text
                  style={[
                    styles.filterButtonText,
                    filtro === "pendentes" && styles.filterButtonTextActive,
                  ]}
                >
                  Pendentes
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[
                  styles.filterButton,
                  filtro === "concluidas" && styles.filterButtonActive,
                ]}
                onPress={() => setFiltro("concluidas")}
              >
                <Text
                  style={[
                    styles.filterButtonText,
                    filtro === "concluidas" && styles.filterButtonTextActive,
                  ]}
                >
                  Concluídas
                </Text>
              </TouchableOpacity>
            </View>
          </>
        }
        ListEmptyComponent={
          <Text style={styles.emptyText}>Nenhuma tarefa encontrada.</Text>
        }
        renderItem={({ item }) => {
          const isConcluida = item.status === "concluida";

          return (
            <View style={styles.card}>
              <View style={styles.cardHeader}>
                <View style={styles.cardContent}>
                  <Text style={styles.cardTitle}>{item.title}</Text>

                  <View
                    style={[
                      styles.statusBadge,
                      isConcluida && styles.statusBadgeDone,
                    ]}
                  >
                    <Text
                      style={[
                        styles.statusBadgeText,
                        isConcluida && styles.statusBadgeTextDone,
                      ]}
                    >
                      {isConcluida ? "Concluída" : "Pendente"}
                    </Text>
                  </View>
                </View>
              </View>

              <View style={styles.cardActions}>
                {!isConcluida && (
                  <>
                    <TouchableOpacity
                      style={styles.completeButton}
                      onPress={() => handleConcluirTarefa(item.id)}
                    >
                      <Text style={styles.completeButtonText}>Concluir</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                      style={styles.editButton}
                      onPress={() => handleStartEditTarefa(item)}
                    >
                      <Text style={styles.editButtonText}>Editar</Text>
                    </TouchableOpacity>
                  </>
                )}

                {isConcluida && (
                  <TouchableOpacity
                    style={styles.reopenButton}
                    onPress={() => handleReabrirTarefa(item.id)}
                  >
                    <Text style={styles.reopenButtonText}>Reabrir</Text>
                  </TouchableOpacity>
                )}

                <TouchableOpacity
                  style={styles.deleteButton}
                  onPress={() => handleDeleteTarefa(item.id)}
                >
                  <Text style={styles.deleteButtonText}>Excluir</Text>
                </TouchableOpacity>
              </View>
            </View>
          );
        }}
      />
    </View>
  );
}