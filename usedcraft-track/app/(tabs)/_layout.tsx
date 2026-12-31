import { Text } from 'react-native';
import { Tabs } from 'expo-router';
import { colors } from '@/theme/tokens';
import { useAuthStore } from '@/store/authStore';

export default function TabsLayout() {
  const { user } = useAuthStore();
  const role = user?.role || 'customer';

  return (
    <Tabs
      key={role}
      screenOptions={{
        headerStyle: { backgroundColor: colors.background },
        headerTintColor: colors.textPrimary,
        headerShadowVisible: false,
        tabBarStyle: {
          backgroundColor: colors.surface,
          borderTopColor: colors.border,
          height: 68,
          paddingBottom: 10,
          paddingTop: 6,
        },
        tabBarActiveTintColor: colors.accent,
        tabBarInactiveTintColor: colors.textSecondary,
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '600',
          letterSpacing: 0.3,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Dashboard',
          tabBarIcon: () => <Text style={{ fontSize: 16 }}>🏠</Text>,
        }}
      />
      <Tabs.Screen
        name="transfers"
        options={{
          title: 'Transfers',
          href: role === 'customer' || role === 'admin' ? undefined : null,
          tabBarIcon: () => <Text style={{ fontSize: 16 }}>🔄</Text>,
        }}
      />
      <Tabs.Screen
        name="documents"
        options={{
          title: 'Docs',
          tabBarIcon: () => <Text style={{ fontSize: 16 }}>📄</Text>,
        }}
      />
      <Tabs.Screen
        name="payments"
        options={{
          title: 'Payments',
          href: role === 'customer' ? undefined : null,
          tabBarIcon: () => <Text style={{ fontSize: 16 }}>💳</Text>,
        }}
      />
      <Tabs.Screen
        name="support"
        options={{
          title: 'Support',
          href: role === 'customer' || role === 'agent' ? undefined : null,
          tabBarIcon: () => <Text style={{ fontSize: 16 }}>💬</Text>,
        }}
      />
      <Tabs.Screen
        name="settings"
        options={{
          title: 'Settings',
          tabBarIcon: () => <Text style={{ fontSize: 16 }}>⚙️</Text>,
        }}
      />
      <Tabs.Screen name="register-vehicle" options={{ href: null, title: 'Register Vehicle' }} />
      <Tabs.Screen name="rto-visits" options={{ href: null, title: 'RTO Visits' }} />
      <Tabs.Screen name="alerts" options={{ href: null, title: 'Alerts' }} />
      <Tabs.Screen
        name="agent-workspace"
        options={{
          title: 'Agent',
          href: role === 'agent' ? undefined : null,
          tabBarIcon: () => <Text style={{ fontSize: 16 }}>🛡️</Text>,
        }}
      />
      <Tabs.Screen
        name="admin-panel"
        options={{
          title: 'Admin',
          href: role === 'admin' ? undefined : null,
          tabBarIcon: () => <Text style={{ fontSize: 16 }}>👑</Text>,
        }}
      />
      <Tabs.Screen
        name="reports"
        options={{
          title: 'Reports',
          href: role === 'admin' ? undefined : null,
          tabBarIcon: () => <Text style={{ fontSize: 16 }}>📊</Text>,
        }}
      />
      <Tabs.Screen name="parties" options={{ href: null, title: 'Buyer & Seller' }} />
    </Tabs>
  );
}
