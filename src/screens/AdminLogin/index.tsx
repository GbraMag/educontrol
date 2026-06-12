import { useState } from "react";
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

import {
  isValidEmail,
  loginUser,
  logoutUser,
} from "../../database/authRepository";

import { styles } from "./styles";

export function AdminLoginScreen() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  function handleAdminLogin() {
    if (email.trim() === "" || password.trim() === "") {
      Alert.alert("Atenção", "Digite e-mail e senha do administrador.");
      return;
    }

    if (!isValidEmail(email)) {
      Alert.alert("Atenção", "Digite um e-mail válido.");
      return;
    }

    try {
      const user = loginUser(email.trim(), password.trim());

      if (user.role !== "admin") {
        logoutUser();
        Alert.alert("Atenção", "Este usuário não possui acesso administrativo.");
        return;
      }

      setEmail("");
      setPassword("");
      setShowPassword(false);
      router.replace("/admin" as any);
    } catch  {
      Alert.alert("Atenção", "E-mail ou senha inválidos.");
    }
  }

  function handleBackToLogin() {
    router.replace("/" as any);
  }

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <View style={styles.content}>
        <Text style={styles.logo}>EduControl</Text>

        <Text style={styles.title}>Administrador</Text>

        <Text style={styles.subtitle}>
          Acesse o painel administrativo do aplicativo.
        </Text>

        <View style={styles.card}>
          <TextInput
            style={styles.input}
            placeholder="E-mail do administrador"
            placeholderTextColor="#9CA3AF"
            value={email}
            onChangeText={setEmail}
            autoCapitalize="none"
            keyboardType="email-address"
          />

          <View style={styles.passwordContainer}>
            <TextInput
              style={styles.passwordInput}
              placeholder="Senha do administrador"
              placeholderTextColor="#9CA3AF"
              value={password}
              onChangeText={setPassword}
              secureTextEntry={!showPassword}
            />

            <TouchableOpacity
              style={styles.showPasswordButton}
              onPress={() => setShowPassword(!showPassword)}
            >
              <Ionicons
                name={showPassword ? "eye-off-outline" : "eye-outline"}
                size={22}
                color="#6B7280"
              />
            </TouchableOpacity>
          </View>

          <TouchableOpacity style={styles.button} onPress={handleAdminLogin}>
            <Text style={styles.buttonText}>Entrar como administrador</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.backButton} onPress={handleBackToLogin}>
            <Text style={styles.backButtonText}>Voltar para login comum</Text>
          </TouchableOpacity>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}