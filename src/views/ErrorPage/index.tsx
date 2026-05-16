import React from 'react';
import { View, Text } from 'react-native';
import { useRouter } from 'expo-router';
import { AlertTriangle } from 'lucide-react-native';
import { GradientButton } from '../../components/Buttons/GradientButton';
import { Colors } from '../../core/config/appConfig';
import { styles } from './styles';

export function ErrorPage() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <AlertTriangle size={64} color={Colors.gradientEnd} />
      <Text style={styles.title}>Página não encontrada</Text>
      <Text style={styles.subtitle}>A rota que você tentou acessar não existe.</Text>
      <GradientButton label="Voltar ao início" onPress={() => router.replace('/(app)/dashboard')} style={styles.btn} />
    </View>
  );
}
