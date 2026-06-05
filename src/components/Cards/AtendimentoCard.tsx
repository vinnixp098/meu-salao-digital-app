import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Clock, User, Scissors } from 'lucide-react-native';
import { IAtendimento } from '../../core/models/interfaces/IAtendimento';
import { StatusBadge } from '../Badges/StatusBadge';
import { Colors, Radius, Spacing } from '../../core/config/appConfig';
import { formatarDataHora } from '@/utils/formateDate';
import { formatarReais } from '@/utils/formateReal';

interface Props {
  atendimento: IAtendimento;
  onPress: (atendimento: IAtendimento) => void;
}

export function AtendimentoCard({ atendimento, onPress }: Props) {
  // console.log("atendimento: ", atendimento)
  const total = atendimento.valorTotal
  // const profissionais = [...new Set(atendimento.itens.map((i) => i.profissional))].join(', ');
  // const servicos = atendimento.itens.map((i) => i.servico.nome).join(', ');

  return (
    <TouchableOpacity style={styles.card} onPress={() => onPress(atendimento)} activeOpacity={0.8}>
      <View style={styles.header}>
        <Text style={styles.cliente}>{atendimento.cliente}</Text>
        <StatusBadge status={atendimento.status} />
      </View>
      {/* <View style={styles.row}>
        <Scissors size={13} color={Colors.gradientEnd} />
        <Text style={styles.info} numberOfLines={1}>{servicos}</Text>
      </View> */}
      {/* <View style={styles.row}>
        <User size={13} color={Colors.accent1} />
        <Text style={styles.info} numberOfLines={1}>{profissionais}</Text>
      </View> */}
      <View style={styles.footer}>
        <View style={styles.row}>
          <Clock size={13} color={Colors.dark1} />
          <Text style={styles.time}>{formatarDataHora(atendimento.dataCriacao)}</Text>
        </View>
        <Text style={styles.valor}>{formatarReais(total)}</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.white,
    borderRadius: Radius.lg,
    padding: Spacing.md,
    marginBottom: Spacing.sm,
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 1,
    shadowRadius: 6,
    elevation: 3,
  },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: Spacing.sm },
  cliente: { fontSize: 15, fontWeight: '700', color: Colors.dark1, flex: 1 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 5, marginBottom: 3 },
  info: { fontSize: 13, color: Colors.dark2, flex: 1 },
  footer: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: Spacing.sm },
  time: { fontSize: 13, color: Colors.dark1, fontWeight: '600' },
  valor: { fontSize: 14, fontWeight: '700', color: Colors.gradientEnd },
});
