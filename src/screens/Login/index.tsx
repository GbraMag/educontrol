import { useEffect, useState } from "react";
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

import { initializeDatabase } from "../../database/database";
import {
  createUser,
  getPasswordValidationMessage,
  isValidEmail,
  isValidPassword,
  loginUser,
} from "../../database/authRepository";

import { styles } from "./styles";

export function LoginScreen() {
  const [isRegister, setIsRegister] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  function clearFields() {
    setName("");
    setEmail("");
    setPassword("");
    setShowPassword(false);
  }

  function redirectByRole(role: string) {
    if (role === "admin") {
      router.replace("/admin" as any);
      return;
    }

    router.replace("/concursos" as any);
  }

  function handleLogin() {
    if (email.trim() === "" || password.trim() === "") {
      Alert.alert("Atenção", "Digite e-mail e senha.");
      return;
    }

    if (!isValidEmail(email)) {
      Alert.alert("Atenção", "Digite um e-mail válido.");
      return;
    }

    try {
      const user = loginUser(email.trim(), password.trim());
      clearFields();
      redirectByRole(user.role);
    } catch {
      Alert.alert("Atenção", "E-mail ou senha inválidos.");
    }
  }

  function handleRegister() {
    if (name.trim() === "" || email.trim() === "" || password.trim() === "") {
      Alert.alert("Atenção", "Preencha nome, e-mail e senha.");
      return;
    }

    if (!isValidEmail(email)) {
      Alert.alert("Atenção", "Digite um e-mail válido.");
      return;
    }

    if (!isValidPassword(password)) {
      Alert.alert("Atenção", getPasswordValidationMessage());
      return;
    }

    try {
      createUser(name.trim(), email.trim(), password.trim());
      const user = loginUser(email.trim(), password.trim());
      clearFields();
      redirectByRole(user.role);
    } catch {
      Alert.alert("Atenção", "Este e-mail já está cadastrado.");
    }
  }

  function handleSubmit() {
    if (isRegister) {
      handleRegister();
      return;
    }

    handleLogin();
  }

  function handleChangeMode() {
    setIsRegister(!isRegister);
    clearFields();
  }

  function handleOpenAdminLogin() {
    router.push("/admin-login" as any);
  }

  function handleOpenForgotPassword() {
    router.push("/forgot-password" as any);
  }

  useEffect(() => {
    initializeDatabase();
  }, []);

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <View style={styles.content}>
        <Text style={styles.logo}>EduControl</Text>

        <Text style={styles.title}>{isRegister ? "Criar conta" : "Entrar"}</Text>

        <Text style={styles.subtitle}>
          {isRegister
            ? "Cadastre-se para organizar seus estudos."
            : "Acesse sua conta para continuar seus estudos."}
        </Text>

        <View style={styles.card}>
          {isRegister && (
            <TextInput
              style={styles.input}
              placeholder="Nome"
              placeholderTextColor="#9CA3AF"
              value={name}
              onChangeText={setName}
            />
          )}

          <TextInput
            style={styles.input}
            placeholder="E-mail"
            placeholderTextColor="#9CA3AF"
            value={email}
            onChangeText={setEmail}
            autoCapitalize="none"
            keyboardType="email-address"
          />

          <View style={styles.passwordContainer}>
            <TextInput
              style={styles.passwordInput}
              placeholder="Senha"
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

          {!isRegister && (
            <TouchableOpacity
              style={styles.forgotButton}
              onPress={handleOpenForgotPassword}
            >
              <Text style={styles.forgotButtonText}>Esqueci minha senha</Text>
            </TouchableOpacity>
          )}

          <TouchableOpacity style={styles.button} onPress={handleSubmit}>
            <Text style={styles.buttonText}>
              {isRegister ? "Criar conta" : "Entrar"}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.linkButton} onPress={handleChangeMode}>
            <Text style={styles.linkButtonText}>
              {isRegister ? "Já tenho uma conta" : "Ainda não tenho uma conta"}
            </Text>
          </TouchableOpacity>
        </View>

        {!isRegister && (
          <TouchableOpacity
            style={styles.adminButton}
            onPress={handleOpenAdminLogin}
          >
            <Text style={styles.adminButtonText}>Acesso administrativo</Text>
          </TouchableOpacity>
        )}
      </View>
    </KeyboardAvoidingView>
  );
}