import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F7FB",
  },
  content: {
    padding: 24,
    paddingTop: 64,
    paddingBottom: 40,
  },
  logo: {
    color: "#2563EB",
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 8,
  },
  title: {
    color: "#111827",
    fontSize: 32,
    fontWeight: "bold",
  },
  subtitle: {
    color: "#6B7280",
    fontSize: 16,
    marginTop: 8,
    marginBottom: 24,
    lineHeight: 22,
  },
  highlightCard: {
    backgroundColor: "#2563EB",
    padding: 24,
    borderRadius: 20,
    marginBottom: 16,
  },
  highlightLabel: {
    color: "#DBEAFE",
    fontSize: 16,
    marginBottom: 8,
  },
  highlightValue: {
    color: "#FFFFFF",
    fontSize: 48,
    fontWeight: "bold",
    marginBottom: 16,
  },
  progressBackground: {
    height: 12,
    backgroundColor: "#93C5FD",
    borderRadius: 999,
    overflow: "hidden",
    marginBottom: 10,
  },
  progressFill: {
    height: "100%",
    backgroundColor: "#FFFFFF",
    borderRadius: 999,
  },
  highlightDescription: {
    color: "#DBEAFE",
    fontSize: 14,
  },
  statusCard: {
    backgroundColor: "#FFFFFF",
    padding: 18,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    marginBottom: 16,
  },
  statusTitle: {
    color: "#111827",
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 8,
  },
  statusDescription: {
    color: "#6B7280",
    fontSize: 15,
    lineHeight: 22,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
    marginBottom: 16,
  },
  card: {
    backgroundColor: "#FFFFFF",
    width: "48%",
    padding: 18,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  cardValue: {
    color: "#111827",
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 6,
  },
  cardLabel: {
    color: "#6B7280",
    fontSize: 14,
    lineHeight: 18,
  },
  infoCard: {
    backgroundColor: "#EFF6FF",
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#BFDBFE",
  },
  infoTitle: {
    color: "#1D4ED8",
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 6,
  },
  infoText: {
    color: "#1E3A8A",
    fontSize: 14,
    lineHeight: 20,
  },
});