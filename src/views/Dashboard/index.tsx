import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  RefreshControl,
  FlatList,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '../../redux/store';
import { Header } from '../../components/Header/Header';
import { KPIcard } from '../../components/Cards/KPIcard';
import { AtendimentoCard } from '../../components/Cards/AtendimentoCard';
import { Loading } from '../../components/Loading/Loading';
import { Colors } from '../../core/config/appConfig';
import { Users, Clock, CheckCircle, DollarSign } from 'lucide-react-native';
import { AtendimentoStatus, IAtendimento } from '../../core/models/interfaces/IAtendimento';
import { useRouter } from 'expo-router';
import { styles } from './styles';
import { buscaUltimosAtendimentosService } from '@/core/services/dashboard/atendimentosService';
import { buscaIndicadoresService } from '@/core/services/dashboard/indicadoresService';

type Periodo = 'Hoje' | 'Semana' | 'Mês';
const PERIODOS: Periodo[] = ['Hoje', 'Semana', 'Mês'];

export const returnTipoTempo = (periodo: Periodo) => {
  switch (periodo) {
    case 'Hoje':
      return 'DIA';
    case 'Semana':
      return 'SEMANA';
    case 'Mês':
      return 'MES';
    default:
      return 'DIA';
  }
};

export interface IKPI {
  atendimentos: number,
  emAndamento: number,
  finalizados: number,
  faturamento: number
}

export function DashboardScreen() {
  const dispatch = useDispatch<AppDispatch>();
  const router = useRouter();

  const { user } = useSelector((state: RootState) => state.auth);

  const [atendimentos, setAtendimentos] = useState<IAtendimento[]>([]);
  const [indicadores, setIndicadores] = useState<IKPI>({
    atendimentos: 0,
    emAndamento: 0,
    finalizados: 0,
    faturamento: 0
  });
  const [periodo, setPeriodo] = useState<Periodo>('Hoje');
  const [refreshing, setRefreshing] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    handleBuscaUltimosAtendimentos();
    handleBuscaIndicadores()
  }, [refreshing]);

  useEffect(() => {
    handleBuscaUltimosAtendimentos();
    handleBuscaIndicadores()
  }, [periodo]);

  const handleBuscaUltimosAtendimentos = async () => {
    setAtendimentos([]);
    setLoading(true);
    const response = await buscaUltimosAtendimentosService(user?.empresaId, null, null, null);

    if (response.data) {
      setAtendimentos(
        [...response.data]
          .sort(
            (a, b) =>
              new Date(b.dataCriacao).getTime() -
              new Date(a.dataCriacao).getTime()
          )
          .slice(0, 6)
      );
      setLoading(false);
    } else {
      setAtendimentos([]);
      setLoading(false);
    }
  };

  const handleBuscaIndicadores = async () => {
    const response = await buscaIndicadoresService(user?.empresaId, returnTipoTempo(periodo));

    if (response.data) {
      setIndicadores(response.data);
    } else {
      setIndicadores({
        atendimentos: 0,
        emAndamento: 0,
        finalizados: 0,
        faturamento: 0
      });
    }
  };

  const onRefresh = async () => {
    try {
      setRefreshing(true);
      setTimeout(setRefreshing, 2000)
    } finally {
      setRefreshing(false);
    }
  };

  return (
    <View style={styles.screen}>
      <Header />

      {loading ? (
        <Loading message="Buscando atendimentos..." />
      ) : (
        <FlatList
          data={atendimentos}
          keyExtractor={(item) => `${item.cliente}+${item.id}`}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
              tintColor={Colors.statusAndamento}
              colors={[Colors.statusAgendado]}
            />
          }
          renderItem={({ item }) => (
            <AtendimentoCard
              atendimento={item}
              onPress={() => { }}
            />
          )}
          ListHeaderComponent={
            <>
              <View style={styles.periodoRow}>
                {PERIODOS.map((p) => (
                  <TouchableOpacity
                    key={p}
                    style={[
                      styles.periodoChip,
                      periodo === p && styles.periodoChipActive,
                    ]}
                    onPress={() => setPeriodo(p)}
                  >
                    <Text
                      style={[
                        styles.periodoText,
                        periodo === p && styles.periodoTextActive,
                      ]}
                    >
                      {p}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>

              <Text style={styles.sectionTitle}>
                Resumo — {periodo}
              </Text>

              <View style={styles.kpiRow}>
                <KPIcard
                  title="Atendimentos"
                  value={indicadores.atendimentos}
                  icon={<Users size={22} color={Colors.white} />}
                  gradientColors={[Colors.gradientStart, Colors.gradientEnd]}
                  style={styles.kpi}
                />

                <KPIcard
                  title="Em Andamento"
                  value={indicadores.emAndamento}
                  icon={<Clock size={22} color={Colors.white} />}
                  gradientColors={[Colors.accent1, '#5A8A6A']}
                  style={styles.kpi}
                />
              </View>

              <View style={styles.kpiRow}>
                <KPIcard
                  title="Finalizados"
                  value={indicadores.finalizados}
                  icon={<CheckCircle size={22} color={Colors.white} />}
                  gradientColors={[Colors.dark1, Colors.dark2]}
                  style={styles.kpi}
                />

                <KPIcard
                  title="Faturamento"
                  value={indicadores.faturamento}
                  icon={<DollarSign size={22} color={Colors.white} />}
                  gradientColors={[Colors.accent2, '#A8882C']}
                  style={styles.kpi}
                />
              </View>

              <Text style={styles.sectionTitle}>
                Últimos atendimentos
              </Text>
            </>
          }
          ListEmptyComponent={
            <Text style={styles.empty}>
              Nenhum atendimento encontrado.
            </Text>
          }
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
        />
      )}
    </View>
  );
}