import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen
        name="index"
        options={{
          headerShown: false,
        }}
      />

      <Stack.Screen
        name="forgot-password/index"
        options={{
          headerShown: false,
        }}
      />

      <Stack.Screen
        name="admin-login/index"
        options={{
          headerShown: false,
        }}
      />

      <Stack.Screen
        name="concursos/index"
        options={{
          headerShown: false,
        }}
      />

      <Stack.Screen
        name="admin/index"
        options={{
          headerShown: false,
        }}
      />

      <Stack.Screen
        name="materias/[concursoId]"
        options={{
          title: "Matérias",
          headerStyle: {
            backgroundColor: "#F5F7FB",
          },
          headerTintColor: "#111827",
          headerShadowVisible: false,
        }}
      />

      <Stack.Screen
        name="tarefas/[materiaId]"
        options={{
          title: "Tarefas",
          headerStyle: {
            backgroundColor: "#F5F7FB",
          },
          headerTintColor: "#111827",
          headerShadowVisible: false,
        }}
      />

      <Stack.Screen
        name="revisoes/[materiaId]"
        options={{
          title: "Revisões",
          headerStyle: {
            backgroundColor: "#F5F7FB",
          },
          headerTintColor: "#111827",
          headerShadowVisible: false,
        }}
      />

      <Stack.Screen
        name="desempenho/[materiaId]"
        options={{
          title: "Desempenho",
          headerStyle: {
            backgroundColor: "#F5F7FB",
          },
          headerTintColor: "#111827",
          headerShadowVisible: false,
        }}
      />
    </Stack>
  );
}