import React from 'react';
import { Tabs } from 'expo-router';
import { LayoutDashboard, CalendarCheck, BarChart2, Cog, Scissors } from 'lucide-react-native';
import { Colors } from '../../src/core/config/appConfig';
import { RootState } from '@/redux/store';
import { useSelector } from 'react-redux';
import NotificationBar from '@/components/NotificationBarProps/NotificationBarProps';

export default function AppLayout() {
  const { notificator } = useSelector((state: RootState) => state.app);
  const { user } = useSelector((state: RootState) => state.auth);

  const isAdmin = (user?.perfil ?? '').trim().toLowerCase() === 'admin';

  return (
    <>
      {notificator.visible && (
        <NotificationBar
          status={notificator.status}
          message={notificator.message}
          time={notificator.time}
          visible={notificator.visible}
        />
      )}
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
            href: !isAdmin ? null : "/(app)/dashboard",
            tabBarIcon: ({ color, size }) => (
              <LayoutDashboard size={size} color={color} />
            ),
          }}
        />
        <Tabs.Screen
          name="atendimento"
          options={{
            title: 'Atendimentos',
            tabBarIcon: ({ color, size }) => (
              <CalendarCheck size={size} color={color} />
            ),
          }}
        />

        <Tabs.Screen
          name="relatorios"
          options={{
            title: 'Relatórios',
            href: !isAdmin ? null : "/(app)/relatorios",
            tabBarIcon: ({ color, size }) => (
              <BarChart2 size={size} color={color} />
            ),
          }}
        />


        <Tabs.Screen
          name="menu"
          options={{
            title: 'Configurações',
            // href: !isAdmin ? null : "/(app)/menu",
            tabBarIcon: ({ color, size }) => <Cog size={size} color={color} />,
          }}
        />

        
      </Tabs>
    </>
  );
}

