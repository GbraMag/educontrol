import { useEffect, useState } from "react";
import {
  Alert,
  FlatList,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { router } from "expo-router";

import { initializeDatabase } from "../../database/database";
import {
  deleteLoggedUserAccount,
  logoutUser,
} from "../../database/authRepository";
import {
  Concurso,
  createConcurso,
  deleteConcurso,
  getConcursos,
  updateConcurso,
} from "../../database/concursosRepository";
import {
  getResumoGeral,
  ResumoGeral,
} from "../../database/resumoRepository";

import { styles } from "./styles";

export function ConcursosScreen() {
  const [name, setName] = useState("");
  const [concursos, setConcursos] = useState<Concurso[]>([]);
  const [resumo, setResumo] = useState<ResumoGeral>({
    total_concursos: 0,
    total_materias: 0,
    total_tarefas: 0,
    revisoes_pendentes: 0,
  });
  const [editingConcursoId, setEditingConcursoId] = useState<number | null>(
    null
  );

  function loadConcursos() {
    const data = getConcursos();
    setConcursos(data);

    const resumoData = getResumoGeral();
    setResumo(resumoData);
  }

  function handleSaveConcurso() {
    if (name.trim() === "") {
      Alert.alert("Atenção", "Digite o nome do concurso.");
      return;
    }

    if (editingConcursoId) {
      updateConcurso(editingConcursoId, name.trim());
      setEditingConcursoId(null);
    } else {
      createConcurso(name.trim());
    }

    setName("");
    loadConcursos();
  }

  function handleStartEditConcurso(concurso: Concurso) {
    setName(concurso.name);
    setEditingConcursoId(concurso.id);
  }

  function handleCancelEditConcurso() {
    setName("");
    setEditingConcursoId(null);
  }

  function handleDeleteConcurso(id: number) {
    Alert.alert(
      "Excluir concurso",
      "Deseja realmente excluir este concurso? As matérias, tarefas e revisões também serão excluídas.",
      [
        {
          text: "Cancelar",
          style: "cancel",
        },
        {
          text: "Excluir",
          style: "destructive",
          onPress: () => {
            deleteConcurso(id);
            loadConcursos();
          },
        },
      ]
    );
  }

  function handleOpenMaterias(concurso: Concurso) {
    router.push({
      pathname: "/materias/[concursoId]" as any,
      params: {
        concursoId: String(concurso.id),
        concursoName: concurso.name,
      },
    });
  }

  function handleDeleteAccount() {
    Alert.alert(
      "Excluir minha conta",
      "Deseja realmente excluir sua conta? Todos os concursos, matérias, tarefas e revisões serão apagados.",
      [
        {
          text: "Cancelar",
          style: "cancel",
        },
        {
          text: "Excluir conta",
          style: "destructive",
          onPress: () => {
            try {
              deleteLoggedUserAccount();
              router.replace("/" as any);
            } catch {
              Alert.alert("Atenção", "Não foi possível excluir esta conta.");
            }
          },
        },
      ]
    );
  }

  function handleLogout() {
    logoutUser();
    router.replace("/" as any);
  }

  useEffect(() => {
    initializeDatabase();
    loadConcursos();
  }, []);

  return (
    <View style={styles.container}>
      <FlatList
        data={concursos}
        keyExtractor={(item) => String(item.id)}
        contentContainerStyle={styles.list}
        ListHeaderComponent={
          <>
            <View style={styles.headerRow}>
              <Text style={styles.logo}>EduControl</Text>

              <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
                <Text style={styles.logoutButtonText}>Sair</Text>
              </TouchableOpacity>
            </View>

            <Text style={styles.title}>Concursos</Text>
            <Text style={styles.subtitle}>
              Organize seus estudos por concurso, matéria e tarefa.
            </Text>

            <View style={styles.summaryCard}>
              <Text style={styles.summaryTitle}>Resumo geral</Text>

              <View style={styles.summaryGrid}>
                <View style={styles.summaryItem}>
                  <Text style={styles.summaryValue}>
                    {resumo.total_concursos}
                  </Text>
                  <Text style={styles.summaryLabel}>Concursos</Text>
                </View>

                <View style={styles.summaryItem}>
                  <Text style={styles.summaryValue}>
                    {resumo.total_materias}
                  </Text>
                  <Text style={styles.summaryLabel}>Matérias</Text>
                </View>

                <View style={styles.summaryItem}>
                  <Text style={styles.summaryValue}>
                    {resumo.total_tarefas}
                  </Text>
                  <Text style={styles.summaryLabel}>Tarefas</Text>
                </View>

                <View style={styles.summaryItem}>
                  <Text style={styles.summaryValue}>
                    {resumo.revisoes_pendentes}
                  </Text>
                  <Text style={styles.summaryLabel}>Revisões pendentes</Text>
                </View>
              </View>
            </View>

            <View style={styles.formCard}>
              <Text style={styles.formTitle}>
                {editingConcursoId ? "Editar concurso" : "Novo concurso"}
              </Text>

              <TextInput
                style={styles.input}
                placeholder="Nome do concurso"
                placeholderTextColor="#9CA3AF"
                value={name}
                onChangeText={setName}
              />

              <TouchableOpacity
                style={styles.button}
                onPress={handleSaveConcurso}
              >
                <Text style={styles.buttonText}>
                  {editingConcursoId
                    ? "Salvar alteração"
                    : "Adicionar concurso"}
                </Text>
              </TouchableOpacity>

              {editingConcursoId && (
                <TouchableOpacity
                  style={styles.cancelButton}
                  onPress={handleCancelEditConcurso}
                >
                  <Text style={styles.cancelButtonText}>Cancelar edição</Text>
                </TouchableOpacity>
              )}
            </View>

            <Text style={styles.sectionTitle}>Concursos cadastrados</Text>
          </>
        }
        ListEmptyComponent={
          <Text style={styles.emptyText}>Nenhum concurso cadastrado ainda.</Text>
        }
        ListFooterComponent={
          <View style={styles.accountCard}>
            <Text style={styles.accountTitle}>Conta</Text>
            <Text style={styles.accountText}>
              Ao excluir sua conta, todos os seus dados cadastrados serão removidos do aplicativo.
            </Text>

            <TouchableOpacity
              style={styles.deleteAccountButton}
              onPress={handleDeleteAccount}
            >
              <Text style={styles.deleteAccountButtonText}>
                Excluir minha conta
              </Text>
            </TouchableOpacity>
          </View>
        }
        renderItem={({ item }) => (
          <View style={styles.card}>
            <TouchableOpacity
              style={styles.cardContent}
              onPress={() => handleOpenMaterias(item)}
            >
              <Text style={styles.cardTitle}>{item.name}</Text>
              <Text style={styles.cardSubtitle}>
                Toque para visualizar matérias
              </Text>
            </TouchableOpacity>

            <View style={styles.cardActions}>
              <TouchableOpacity
                style={styles.editButton}
                onPress={() => handleStartEditConcurso(item)}
              >
                <Text style={styles.editButtonText}>Editar</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.deleteButton}
                onPress={() => handleDeleteConcurso(item.id)}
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