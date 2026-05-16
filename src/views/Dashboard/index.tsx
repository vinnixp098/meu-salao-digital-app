import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '../../redux/store';
import { fetchAtendimentos } from '../../redux/reducers/atendimentoReducer';
import { Header } from '../../components/Header/Header';
import { KPIcard } from '../../components/Cards/KPIcard';
import { AtendimentoCard } from '../../components/Cards/AtendimentoCard';
import { Loading } from '../../components/Loading/Loading';
import { Colors } from '../../core/config/appConfig';
import { Users, Clock, CheckCircle, DollarSign } from 'lucide-react-native';
import { IAtendimento } from '../../core/models/interfaces/IAtendimento';
import { useRouter } from 'expo-router';
import { styles } from './styles';

type Periodo = 'Hoje' | 'Semana' | 'Mês';
const PERIODOS: Periodo[] = ['Hoje', 'Semana', 'Mês'];

const KPI_MOCK: Record<Periodo, { atendimentos: number; emAndamento: number; finalizados: number; faturamento: number }> = {
  Hoje:   { atendimentos: 8,  emAndamento: 3, finalizados: 4,  faturamento: 620   },
  Semana: { atendimentos: 47, emAndamento: 9, finalizados: 31, faturamento: 4380  },
  Mês:    { atendimentos: 183, emAndamento: 12, finalizados: 154, faturamento: 18750 },
};

export function DashboardScreen() {
  const dispatch = useDispatch<AppDispatch>();
  const router = useRouter();
  const { list, loading } = useSelector((state: RootState) => state.atendimento);
  const [periodo, setPeriodo] = useState<Periodo>('Hoje');

  useEffect(() => { dispatch(fetchAtendimentos()); }, []);

  const kpi = KPI_MOCK[periodo];
  const ultimos = list.slice(0, 3);

  if (loading && list.length === 0) return <Loading message="Carregando dashboard..." />;

  return (
    <View style={styles.screen}>
      <Header />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>

        <View style={styles.periodoRow}>
          {PERIODOS.map((p) => (
            <TouchableOpacity
              key={p}
              style={[styles.periodoChip, periodo === p && styles.periodoChipActive]}
              onPress={() => setPeriodo(p)}
            >
              <Text style={[styles.periodoText, periodo === p && styles.periodoTextActive]}>{p}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.sectionTitle}>Resumo — {periodo}</Text>

        <View style={styles.kpiRow}>
          <KPIcard title="Atendimentos" value={String(kpi.atendimentos)} icon={<Users size={22} color={Colors.white} />} gradientColors={[Colors.gradientStart, Colors.gradientEnd]} style={styles.kpi} />
          <KPIcard title="Em Andamento" value={String(kpi.emAndamento)} icon={<Clock size={22} color={Colors.white} />} gradientColors={[Colors.accent1, '#5A8A6A']} style={styles.kpi} />
        </View>

        <View style={styles.kpiRow}>
          <KPIcard title="Finalizados" value={String(kpi.finalizados)} icon={<CheckCircle size={22} color={Colors.white} />} gradientColors={[Colors.dark1, Colors.dark2]} style={styles.kpi} />
          <KPIcard title="Faturamento" value={`R$${kpi.faturamento.toLocaleString('pt-BR')}`} icon={<DollarSign size={22} color={Colors.white} />} gradientColors={[Colors.accent2, '#A8882C']} style={styles.kpi} />
        </View>

        <Text style={styles.sectionTitle}>Últimos Atendimentos</Text>
        {ultimos.map((a: IAtendimento) => (
          <AtendimentoCard key={a.id} atendimento={a} onPress={() => router.push('/(app)/atendimento')} />
        ))}
      </ScrollView>
    </View>
  );
}
