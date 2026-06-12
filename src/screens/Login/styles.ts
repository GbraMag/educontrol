import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F7FB",
  },
  content: {
    flex: 1,
    padding: 24,
    justifyContent: "center",
  },
  logo: {
    color: "#2563EB",
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 24,
  },
  title: {
    color: "#111827",
    fontSize: 40,
    fontWeight: "bold",
  },
  subtitle: {
    color: "#6B7280",
    fontSize: 16,
    marginTop: 8,
    marginBottom: 24,
    lineHeight: 22,
  },
  card: {
    backgroundColor: "#FFFFFF",
    padding: 18,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  input: {
    backgroundColor: "#F9FAFB",
    borderRadius: 14,
    padding: 16,
    fontSize: 16,
    color: "#111827",
    borderWidth: 1,
    borderColor: "#E5E7EB",
    marginBottom: 12,
  },
  passwordContainer: {
    backgroundColor: "#F9FAFB",
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    marginBottom: 8,
    flexDirection: "row",
    alignItems: "center",
  },
  passwordInput: {
    flex: 1,
    padding: 16,
    fontSize: 16,
    color: "#111827",
  },
  showPasswordButton: {
    paddingHorizontal: 14,
    paddingVertical: 16,
  },
  forgotButton: {
    alignSelf: "flex-end",
    marginBottom: 12,
  },
  forgotButtonText: {
    color: "#2563EB",
    fontSize: 14,
    fontWeight: "bold",
  },
  button: {
    backgroundColor: "#2563EB",
    padding: 16,
    borderRadius: 14,
    alignItems: "center",
    marginTop: 4,
  },
  buttonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
  },
  linkButton: {
    alignItems: "center",
    marginTop: 16,
  },
  linkButtonText: {
    color: "#2563EB",
    fontSize: 15,
    fontWeight: "bold",
  },
  adminButton: {
    backgroundColor: "#EFF6FF",
    padding: 14,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#BFDBFE",
    alignItems: "center",
    marginTop: 16,
  },
  adminButtonText: {
    color: "#1D4ED8",
    fontSize: 15,
    fontWeight: "bold",
  },
});