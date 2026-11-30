import { Stack } from 'expo-router';

// Define a navegação em pilha usada por todas as rotas de src/app.
export default function RootLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false, // Oculta o cabeçalho padrão (Expo Starter)
      }}
    />
  );
}
