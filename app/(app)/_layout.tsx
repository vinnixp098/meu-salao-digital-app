import React from 'react';
import { Tabs } from 'expo-router';
import { LayoutDashboard, CalendarCheck, BarChart2 } from 'lucide-react-native';
import { Colors } from '../../src/core/config/appConfig';

export default function AppLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: Colors.gradientEnd,
        tabBarInactiveTintColor: 'rgba(74,64,53,0.45)',
        tabBarStyle: {
          backgroundColor: Colors.white,
          borderTopColor: 'rgba(74,64,53,0.1)',
          elevation: 8,
          shadowColor: Colors.shadow,
          shadowOffset: { width: 0, height: -2 },
          shadowOpacity: 1,
          shadowRadius: 8,
          height: 60,
          paddingBottom: 8,
        },
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: '600',
        },
      }}
    >
      <Tabs.Screen
        name="dashboard"
        options={{
          title: 'Dashboard',
          tabBarIcon: ({ color, size }) => <LayoutDashboard size={size} color={color} />,
        }}
      />
      <Tabs.Screen
        name="atendimento"
        options={{
          title: 'Atendimentos',
          tabBarIcon: ({ color, size }) => <CalendarCheck size={size} color={color} />,
        }}
      />
      <Tabs.Screen
        name="relatorios"
        options={{
          title: 'Relatórios',
          tabBarIcon: ({ color, size }) => <BarChart2 size={size} color={color} />,
        }}
      />
    </Tabs>
  );
}
