import { useEffect, useState } from "react";
import { Alert, ScrollView, Text, TouchableOpacity, View } from "react-native";
import { router } from "expo-router";

import { logoutUser } from "../../database/authRepository";
import {
  AdminResumo,
  AdminUser,
  deleteUserByAdmin,
  getAdminResumo,
  getAdminUsers,
} from "../../database/adminRepository";

import { styles } from "./styles";

export function AdminScreen() {
  const [resumo, setResumo] = useState<AdminResumo>({
    total_usuarios: 0,
    total_concursos: 0,
    total_materias: 0,
    total_tarefas: 0,
    tarefas_concluidas: 0,
    tarefas_pendentes: 0,
    total_revisoes: 0,
    revisoes_pendentes: 0,
  });
  const [users, setUsers] = useState<AdminUser[]>([]);

  function loadResumo() {
    const data = getAdminResumo();
    const usersData = getAdminUsers();

    setResumo(data);
    setUsers(usersData);
  }

  function handleGoToApp() {
    router.push("/concursos" as any);
  }

  function handleDeleteUser(user: AdminUser) {
    Alert.alert(
      "Excluir usuário",
      `Deseja excluir a conta de ${user.name}? Todos os dados desse usuário serão removidos.`,
      [
        {
          text: "Cancelar",
          style: "cancel",
        },
        {
          text: "Excluir",
          style: "destructive",
          onPress: () => {
            try {
              deleteUserByAdmin(user.id);
              loadResumo();
            } catch {
              Alert.alert("Atenção", "Não foi possível excluir este usuário.");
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
    loadResumo();
  }, []);

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.headerRow}>
        <Text style={styles.logo}>EduControl</Text>

        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <Text style={styles.logoutButtonText}>Sair</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.title}>Painel Administrativo</Text>
      <Text style={styles.subtitle}>
        Acompanhe os dados gerais cadastrados no aplicativo.
      </Text>

      <View style={styles.highlightCard}>
        <Text style={styles.highlightLabel}>Usuários cadastrados</Text>
        <Text style={styles.highlightValue}>{resumo.total_usuarios}</Text>
        <Text style={styles.highlightDescription}>
          Total de contas comuns criadas no app.
        </Text>
      </View>

      <View style={styles.grid}>
        <View style={styles.card}>
          <Text style={styles.cardValue}>{resumo.total_concursos}</Text>
          <Text style={styles.cardLabel}>Concursos</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardValue}>{resumo.total_materias}</Text>
          <Text style={styles.cardLabel}>Matérias</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardValue}>{resumo.total_tarefas}</Text>
          <Text style={styles.cardLabel}>Tarefas</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardValue}>{resumo.total_revisoes}</Text>
          <Text style={styles.cardLabel}>Revisões</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardValue}>{resumo.tarefas_concluidas}</Text>
          <Text style={styles.cardLabel}>Tarefas concluídas</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardValue}>{resumo.tarefas_pendentes}</Text>
          <Text style={styles.cardLabel}>Tarefas pendentes</Text>
        </View>

        <View style={styles.cardFull}>
          <Text style={styles.cardValue}>{resumo.revisoes_pendentes}</Text>
          <Text style={styles.cardLabel}>Revisões pendentes</Text>
        </View>
      </View>

      <View style={styles.infoCard}>
        <Text style={styles.infoTitle}>Função do administrador</Text>
        <Text style={styles.infoText}>
          Esta tela permite visualizar indicadores gerais do aplicativo e
          gerenciar contas comuns cadastradas.
        </Text>
      </View>

      <Text style={styles.sectionTitle}>Usuários cadastrados</Text>

      {users.length === 0 && (
        <Text style={styles.emptyText}>Nenhum usuário comum cadastrado.</Text>
      )}

      {users.map((item) => (
        <View style={styles.userCard} key={String(item.id)}>
          <View style={styles.userInfo}>
            <Text style={styles.userName}>{item.name}</Text>
            <Text style={styles.userEmail}>{item.email}</Text>
          </View>

          <TouchableOpacity
            style={styles.deleteUserButton}
            onPress={() => handleDeleteUser(item)}
          >
            <Text style={styles.deleteUserButtonText}>Excluir</Text>
          </TouchableOpacity>
        </View>
      ))}

      <TouchableOpacity style={styles.button} onPress={handleGoToApp}>
        <Text style={styles.buttonText}>Ir para o aplicativo</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}