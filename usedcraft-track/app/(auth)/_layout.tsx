import { Stack } from 'expo-router';
import { colors } from '@/theme/tokens';

export default function AuthLayout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: colors.background },
        headerTintColor: colors.textPrimary,
        headerShadowVisible: false,
        contentStyle: { backgroundColor: colors.background },
        animation: 'slide_from_right',
      }}
    >
      <Stack.Screen name="welcome" options={{ headerShown: false }} />
      <Stack.Screen name="login" options={{ headerShown: false }} />
      <Stack.Screen name="profile-setup" options={{ title: 'Profile Setup' }} />
      <Stack.Screen name="otp" options={{ title: 'Verify Phone OTP' }} />
      <Stack.Screen
        name="admin-recovery"
        options={{ title: 'Admin Role Recovery' }}
      />
    </Stack>
  );
}
