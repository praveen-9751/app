import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      <Stack.Screen name="crafts/[id]" options={{ title: 'Craft Details' }} />
    </Stack>
  );
}
