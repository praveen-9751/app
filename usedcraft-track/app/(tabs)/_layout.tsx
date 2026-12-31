import { Text } from 'react-native';
import { Tabs } from 'expo-router';
import { colors } from '@/theme/tokens';

export default function TabsLayout() {
  return (
    <Tabs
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
          tabBarIcon: () => <Text style={{ fontSize: 16 }}>💳</Text>,
        }}
      />
      <Tabs.Screen
        name="support"
        options={{
          title: 'Support',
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
      <Tabs.Screen name="inventory" options={{ href: null, title: 'Inventory' }} />
      <Tabs.Screen name="register-vehicle" options={{ href: null, title: 'Register Vehicle' }} />
      <Tabs.Screen name="rto-visits" options={{ href: null, title: 'RTO Visits' }} />
      <Tabs.Screen name="alerts" options={{ href: null, title: 'Alerts' }} />
      <Tabs.Screen name="agent-workspace" options={{ href: null, title: 'Agent Workspace' }} />
      <Tabs.Screen name="admin-panel" options={{ href: null, title: 'Admin Panel' }} />
      <Tabs.Screen name="reports" options={{ href: null, title: 'Reports' }} />
      <Tabs.Screen name="parties" options={{ href: null, title: 'Buyer & Seller' }} />
      <Tabs.Screen name="scan" options={{ href: null, title: 'Scan Tag' }} />
    </Tabs>
  );
}
