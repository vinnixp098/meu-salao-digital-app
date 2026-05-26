import React from 'react';
import { View, Text, StyleSheet, ViewStyle } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors, Radius, Spacing } from '../../core/config/appConfig';
import { formatarReais } from '@/utils/formateReal';

interface Props {
  title: string;
  value: number;
  icon: React.ReactNode;
  gradientColors?: [string, string];
  style?: ViewStyle;
}

export function KPIcard({
  title,
  value,
  icon,
  gradientColors = [Colors.gradientStart, Colors.gradientEnd],
  style,
}: Props) {
  console.log("value: ", value)
  return (
    <LinearGradient colors={gradientColors} style={[styles.card, style]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}>
      <View style={styles.iconWrap}>{icon}</View>
      <Text style={styles.value}>{title != "Faturamento" ? value : formatarReais(value)}</Text>
      <Text style={styles.title}>{title}</Text>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: Radius.lg,
    padding: Spacing.md,
    flex: 1,
    minWidth: 140,
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 1,
    shadowRadius: 8,
    elevation: 5,
  },
  iconWrap: {
    marginBottom: Spacing.sm,
  },
  value: {
    color: Colors.white,
    fontSize: 22,
    fontWeight: '800',
  },
  title: {
    color: 'rgba(255,255,255,0.85)',
    fontSize: 12,
    marginTop: 2,
    fontWeight: '500',
  },
});
