import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { AtendimentoStatus } from '../../core/models/interfaces/IAtendimento';
import { Colors, Radius } from '../../core/config/appConfig';
import { returnStatus } from '@/utils/returnStatus';

const STATUS_CONFIG: Record<AtendimentoStatus, { bg: string; text: string }> = {
  'EM_ANDAMENTO': { bg: 'rgba(122,158,135,0.18)', text: Colors.statusAndamento },
  "AGENDADO": { bg: 'rgba(201,168,76,0.18)', text: Colors.statusAgendado },
  "FINALIZADO": { bg: 'rgba(196,133,90,0.18)', text: Colors.statusFinalizado },
  "CANCELADO": { bg: 'rgba(192,57,43,0.15)', text: Colors.statusCancelado },
};

interface Props {
  status: AtendimentoStatus;
}

export function StatusBadge({ status }: Props) {
  const config = STATUS_CONFIG[status];
  return (
    <View style={[styles.badge, { backgroundColor: config.bg }]}>
      <Text style={[styles.text, { color: config.text }]}>{returnStatus(status)}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: Radius.xl,
  },
  text: {
    fontSize: 11,
    fontWeight: '700',
  },
});
