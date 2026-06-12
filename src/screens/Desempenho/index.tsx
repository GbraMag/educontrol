import { useCallback, useEffect, useState } from "react";
import { ScrollView, Text, View } from "react-native";
import { useLocalSearchParams } from "expo-router";

import {
  DesempenhoMateria,
  getAproveitamento,
  getDesempenhoByMateria,
} from "../../database/desempenhoRepository";

import { styles } from "./styles";

export function DesempenhoScreen() {
  const { materiaId, materiaName } = useLocalSearchParams();

  const [desempenho, setDesempenho] = useState<DesempenhoMateria>({
    total_tarefas: 0,
    tarefas_concluidas: 0,
    tarefas_pendentes: 0,
    revisoes_pendentes: 0,
  });

  const materiaIdNumber = Number(materiaId);

  const aproveitamento = getAproveitamento(
    desempenho.total_tarefas,
    desempenho.tarefas_concluidas
  );

  const loadDesempenho = useCallback(() => {
    const data = getDesempenhoByMateria(materiaIdNumber);
    setDesempenho(data);
  }, [materiaIdNumber]);

  function getStatusText() {
    if (desempenho.total_tarefas === 0) {
      return "Sem dados suficientes";
    }

    if (aproveitamento >= 80) {
      return "Excelente desempenho";
    }

    if (aproveitamento >= 50) {
      return "Bom desempenho";
    }

    return "Precisa de mais atenção";
  }

  function getStatusDescription() {
    if (desempenho.total_tarefas === 0) {
      return "Cadastre e conclua tarefas para gerar indicadores de desempenho.";
    }

    if (aproveitamento >= 80) {
      return "A matéria está com ótimo avanço. Continue mantendo a rotina de estudos.";
    }

    if (aproveitamento >= 50) {
      return "A matéria está evoluindo, mas ainda possui tarefas pendentes.";
    }

    return "A matéria precisa de mais dedicação e acompanhamento das tarefas.";
  }

  useEffect(() => {
    loadDesempenho();
  }, [loadDesempenho]);

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <Text style={styles.title}>Desempenho</Text>
      <Text style={styles.subtitle}>Matéria: {String(materiaName)}</Text>

      <View style={styles.highlightCard}>
        <Text style={styles.highlightLabel}>Aproveitamento geral</Text>
        <Text style={styles.highlightValue}>{aproveitamento}%</Text>

        <View style={styles.progressBackground}>
          <View
            style={[styles.progressFill, { width: `${aproveitamento}%` }]}
          />
        </View>

        <Text style={styles.highlightDescription}>
          {desempenho.tarefas_concluidas} de {desempenho.total_tarefas} tarefas
          concluídas
        </Text>
      </View>

      <View style={styles.statusCard}>
        <Text style={styles.statusTitle}>{getStatusText()}</Text>
        <Text style={styles.statusDescription}>{getStatusDescription()}</Text>
      </View>

      <View style={styles.grid}>
        <View style={styles.card}>
          <Text style={styles.cardValue}>{desempenho.total_tarefas}</Text>
          <Text style={styles.cardLabel}>Total de tarefas</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardValue}>{desempenho.tarefas_concluidas}</Text>
          <Text style={styles.cardLabel}>Concluídas</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardValue}>{desempenho.tarefas_pendentes}</Text>
          <Text style={styles.cardLabel}>Pendentes</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardValue}>{desempenho.revisoes_pendentes}</Text>
          <Text style={styles.cardLabel}>Revisões pendentes</Text>
        </View>
      </View>

      <View style={styles.infoCard}>
        <Text style={styles.infoTitle}>Indicadores utilizados</Text>
        <Text style={styles.infoText}>
          O desempenho é calculado com base na quantidade de tarefas concluídas
          em relação ao total de tarefas cadastradas na matéria.
        </Text>
      </View>
    </ScrollView>
  );
}