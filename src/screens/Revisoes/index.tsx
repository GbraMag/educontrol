import { useCallback, useEffect, useState } from "react";
import { FlatList, Text, TouchableOpacity, View } from "react-native";
import { useLocalSearchParams } from "expo-router";

import {
  concluirRevisao,
  getRevisoesByMateria,
  RevisaoComTarefa,
} from "../../database/revisoesRepository";

import { styles } from "./styles";

type FiltroRevisao = "todas" | "pendentes" | "concluidas" | "atrasadas";

export function RevisoesScreen() {
  const { materiaId, materiaName } = useLocalSearchParams();

  const [revisoes, setRevisoes] = useState<RevisaoComTarefa[]>([]);
  const [filtro, setFiltro] = useState<FiltroRevisao>("todas");

  const materiaIdNumber = Number(materiaId);

  const totalRevisoes = revisoes.length;
  const revisoesConcluidas = revisoes.filter(
    (item) => item.status === "concluida"
  ).length;
  const revisoesPendentes = revisoes.filter(
    (item) => item.status !== "concluida"
  ).length;
  const progresso =
    totalRevisoes === 0
      ? 0
      : Math.round((revisoesConcluidas / totalRevisoes) * 100);

  const loadRevisoes = useCallback(() => {
    const data = getRevisoesByMateria(materiaIdNumber);
    setRevisoes(data);
  }, [materiaIdNumber]);

  function handleConcluirRevisao(id: number) {
    concluirRevisao(id);
    loadRevisoes();
  }

  function formatDate(date: string) {
    return new Date(date).toLocaleDateString("pt-BR");
  }

  function isLate(date: string, status: string) {
    if (status === "concluida") {
      return false;
    }

    const today = new Date();
    const reviewDate = new Date(date);

    today.setHours(0, 0, 0, 0);
    reviewDate.setHours(0, 0, 0, 0);

    return reviewDate < today;
  }

  function getStatusText(item: RevisaoComTarefa) {
    if (item.status === "concluida") {
      return "Concluída";
    }

    if (isLate(item.review_date, item.status)) {
      return "Atrasada";
    }

    return "Pendente";
  }

  function getCycleText(item: RevisaoComTarefa) {
    if (item.cycle && item.days_after) {
      return `${item.cycle} — ${item.days_after} dia(s) após o estudo`;
    }

    return "Revisão espaçada";
  }

  const revisoesFiltradas = revisoes.filter((item) => {
    if (filtro === "pendentes") {
      return item.status !== "concluida" && !isLate(item.review_date, item.status);
    }

    if (filtro === "concluidas") {
      return item.status === "concluida";
    }

    if (filtro === "atrasadas") {
      return isLate(item.review_date, item.status);
    }

    return true;
  });

  useEffect(() => {
    loadRevisoes();
  }, [loadRevisoes]);

  return (
    <View style={styles.container}>
      <FlatList
        data={revisoesFiltradas}
        keyExtractor={(item) => String(item.id)}
        contentContainerStyle={styles.list}
        ListHeaderComponent={
          <>
            <Text style={styles.logo}>EduControl</Text>
            <Text style={styles.title}>Revisões</Text>
            <Text style={styles.subtitle}>
              Revisões espaçadas da matéria {String(materiaName)}
            </Text>

            <View style={styles.infoCard}>
              <Text style={styles.infoTitle}>Como funciona?</Text>
              <Text style={styles.infoText}>
                Ao concluir uma tarefa, o app gera revisões automáticas para 1,
                3 e 7 dias após o estudo.
              </Text>
            </View>

            <View style={styles.summaryCard}>
              <Text style={styles.summaryTitle}>Progresso das revisões</Text>

              <View style={styles.progressBackground}>
                <View style={[styles.progressFill, { width: `${progresso}%` }]} />
              </View>

              <Text style={styles.progressText}>{progresso}% concluído</Text>

              <View style={styles.summaryRow}>
                <View style={styles.summaryItem}>
                  <Text style={styles.summaryValue}>{revisoesPendentes}</Text>
                  <Text style={styles.summaryLabel}>Pendentes</Text>
                </View>

                <View style={styles.summaryItem}>
                  <Text style={styles.summaryValue}>{revisoesConcluidas}</Text>
                  <Text style={styles.summaryLabel}>Concluídas</Text>
                </View>

                <View style={styles.summaryItem}>
                  <Text style={styles.summaryValue}>{totalRevisoes}</Text>
                  <Text style={styles.summaryLabel}>Total</Text>
                </View>
              </View>
            </View>

            <Text style={styles.sectionTitle}>Revisões cadastradas</Text>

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

              <TouchableOpacity
                style={[
                  styles.filterButton,
                  filtro === "atrasadas" && styles.filterButtonActive,
                ]}
                onPress={() => setFiltro("atrasadas")}
              >
                <Text
                  style={[
                    styles.filterButtonText,
                    filtro === "atrasadas" && styles.filterButtonTextActive,
                  ]}
                >
                  Atrasadas
                </Text>
              </TouchableOpacity>
            </View>
          </>
        }
        ListEmptyComponent={
          <Text style={styles.emptyText}>Nenhuma revisão encontrada.</Text>
        }
        renderItem={({ item }) => {
          const late = isLate(item.review_date, item.status);
          const done = item.status === "concluida";

          return (
            <View style={styles.card}>
              <View style={styles.cardHeader}>
                <Text style={styles.badge}>Revisão espaçada</Text>

                <View
                  style={[
                    styles.statusBadge,
                    done && styles.statusBadgeDone,
                    late && styles.statusBadgeLate,
                  ]}
                >
                  <Text
                    style={[
                      styles.statusBadgeText,
                      done && styles.statusBadgeTextDone,
                      late && styles.statusBadgeTextLate,
                    ]}
                  >
                    {getStatusText(item)}
                  </Text>
                </View>
              </View>

              <Text style={styles.cardTitle}>Revisar: {item.task_title}</Text>

              <View style={styles.detailBox}>
                <Text style={styles.detailLabel}>Matéria</Text>
                <Text style={styles.detailValue}>{String(materiaName)}</Text>
              </View>

              <View style={styles.detailBox}>
                <Text style={styles.detailLabel}>Ciclo</Text>
                <Text style={styles.detailValue}>{getCycleText(item)}</Text>
              </View>

              <View style={styles.detailBox}>
                <Text style={styles.detailLabel}>Data da revisão</Text>
                <Text style={styles.detailValue}>
                  {formatDate(item.review_date)}
                </Text>
              </View>

              {item.status !== "concluida" && (
                <TouchableOpacity
                  style={styles.button}
                  onPress={() => handleConcluirRevisao(item.id)}
                >
                  <Text style={styles.buttonText}>Marcar como concluída</Text>
                </TouchableOpacity>
              )}
            </View>
          );
        }}
      />
    </View>
  );
}