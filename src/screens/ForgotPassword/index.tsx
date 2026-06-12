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
  getPasswordValidationMessage,
  isValidEmail,
  isValidPassword,
  resetUserPassword,
} from "../../database/authRepository";

import { styles } from "./styles";

export function ForgotPasswordScreen() {
  const [email, setEmail] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  function clearFields() {
    setEmail("");
    setNewPassword("");
    setConfirmPassword("");
    setShowPassword(false);
  }

  function handleResetPassword() {
    if (
      email.trim() === "" ||
      newPassword.trim() === "" ||
      confirmPassword.trim() === ""
    ) {
      Alert.alert("Atenção", "Preencha todos os campos.");
      return;
    }

    if (!isValidEmail(email)) {
      Alert.alert("Atenção", "Digite um e-mail válido.");
      return;
    }

    if (!isValidPassword(newPassword)) {
      Alert.alert("Atenção", getPasswordValidationMessage());
      return;
    }

    if (newPassword.trim() !== confirmPassword.trim()) {
      Alert.alert("Atenção", "As senhas não são iguais.");
      return;
    }

    try {
      resetUserPassword(email.trim(), newPassword.trim());
      clearFields();

      Alert.alert("Sucesso", "Senha alterada com sucesso.", [
        {
          text: "Voltar para login",
          onPress: () => router.replace("/" as any),
        },
      ]);
    } catch {
      Alert.alert("Atenção", "E-mail não encontrado.");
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

        <Text style={styles.title}>Recuperar senha</Text>

        <Text style={styles.subtitle}>
          Informe o e-mail cadastrado e escolha uma nova senha.
        </Text>

        <View style={styles.card}>
          <TextInput
            style={styles.input}
            placeholder="E-mail cadastrado"
            placeholderTextColor="#9CA3AF"
            value={email}
            onChangeText={setEmail}
            autoCapitalize="none"
            keyboardType="email-address"
          />

          <View style={styles.passwordContainer}>
            <TextInput
              style={styles.passwordInput}
              placeholder="Nova senha"
              placeholderTextColor="#9CA3AF"
              value={newPassword}
              onChangeText={setNewPassword}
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

          <View style={styles.passwordContainer}>
            <TextInput
              style={styles.passwordInput}
              placeholder="Confirmar nova senha"
              placeholderTextColor="#9CA3AF"
              value={confirmPassword}
              onChangeText={setConfirmPassword}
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

          <TouchableOpacity style={styles.button} onPress={handleResetPassword}>
            <Text style={styles.buttonText}>Alterar senha</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.backButton} onPress={handleBackToLogin}>
            <Text style={styles.backButtonText}>Voltar para login</Text>
          </TouchableOpacity>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}