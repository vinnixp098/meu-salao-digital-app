import React, { useMemo, useEffect, useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, Platform, RefreshControl } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import DateTimePicker, { DateTimePickerEvent } from '@react-native-community/datetimepicker';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '../../redux/store';
import { Header } from '../../components/Header/Header';
import { StatusBadge } from '../../components/Badges/StatusBadge';
import { SearchInput } from '../../components/Inputs/SearchInput';
import { GradientButton } from '../../components/Buttons/GradientButton';
import { CustomModal } from '../../components/Modal/CustomModal';
import { Loading } from '../../components/Loading/Loading';
import { IAtendimento, AtendimentoStatus } from '../../core/models/interfaces/IAtendimento';
import { Colors } from '../../core/config/appConfig';
import { BarChart2, User, Scissors, Calendar, Clock, DollarSign, FileText, Users, Plus, Check, ChevronDown } from 'lucide-react-native';
import { styles, modal } from './styles';
import { IKPI, returnTipoTempo } from '../Dashboard';
import { buscaIndicadoresService } from '@/core/services/dashboard/indicadoresService';
import { buscaUltimosAtendimentosService } from '@/core/services/dashboard/atendimentosService';
import { formatarData, formatarDataHora } from '@/utils/formateDate';
import { formatarReais } from '@/utils/formateReal';
import { AtendimentoCard } from '@/components/Cards/AtendimentoCard';
import { KPIcard } from '@/components/Cards/KPIcard';
import { returnStatus } from '@/utils/returnStatus';

function fmt(d: Date): string {
  return d.toISOString().split('T')[0];
}

function fmtDisplay(d: Date): string {
  const dd = String(d.getDate()).padStart(2, '0');
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  return `${dd}/${mm}/${d.getFullYear()}`;
}

const FILTERS: (AtendimentoStatus | 'Todos')[] = ['Todos', 'AGENDADO', 'CANCELADO', 'EM_ANDAMENTO', 'FINALIZADO'];

export function RelatoriosScreen() {
  const dispatch = useDispatch<AppDispatch>();
  const { loading } = useSelector((state: RootState) => state.atendimento);

  const today = new Date();
  const [dataInicio, setDataInicio] = useState(today);
  const [dataFim, setDataFim] = useState(today);
  const [picker, setPicker] = useState<'inicio' | 'fim' | null>(null);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<AtendimentoStatus | 'Todos'>('Todos');
  const [showStatusFilter, setShowStatusFilter] = useState(false);
  const [selected, setSelected] = useState<IAtendimento | null>(null);
  const [showSearchAndStatus, setShowSearchAndStatus] = useState(true);
  const [atendimentos, setAtendimentos] = useState<IAtendimento[]>([]);
  const [indicadores, setIndicadores] = useState<IKPI>({
    atendimentos: 0,
    emAndamento: 0,
    finalizados: 0,
    faturamento: 0
  });
  const [refreshing, setRefreshing] = useState(false);
  const [loadingState, setLoading] = useState(false);
  const { user } = useSelector((state: RootState) => state.auth);
  const [showFilter, setShowFilter] = useState(false);

  useEffect(() => {
    handleBuscaUltimosAtendimentos();
  }, [refreshing]);

  useEffect(() => {
    handleBuscaUltimosAtendimentos();
  }, [dataInicio]);

  useEffect(() => {
    handleBuscaUltimosAtendimentos();
  }, [dataFim]);

  useEffect(() => {
    handleBuscaUltimosAtendimentos();
  }, [filter]);

  const dataInicioFormatada =
    `${dataInicio.getFullYear()}-${String(dataInicio.getMonth() + 1).padStart(2, '0')}-${String(dataInicio.getDate()).padStart(2, '0')}`;

  const dataFimFormatada =
    `${dataFim.getFullYear()}-${String(dataFim.getMonth() + 1).padStart(2, '0')}-${String(dataFim.getDate()).padStart(2, '0')}`;

  const handleBuscaUltimosAtendimentos = async () => {
    setAtendimentos([]);
    setLoading(true);
    const response = await buscaUltimosAtendimentosService(user?.empresaId, filter == "Todos" ? null : filter, dataInicioFormatada, dataFimFormatada);

    if (response.data) {
      setAtendimentos(
        [...response.data]
          .sort(
            (a, b) =>
              new Date(b.dataCriacao).getTime() -
              new Date(a.dataCriacao).getTime()
          )
          .slice(0, 12)
      );
      setLoading(false);
    } else {
      setAtendimentos([]);
      setLoading(false);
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

  function onPickerChange(event: DateTimePickerEvent, date?: Date) {
    if (Platform.OS === 'android') setPicker(null);
    if (event.type === 'dismissed' || !date) return;
    if (picker === 'inicio') setDataInicio(date);
    else setDataFim(date);
  }

  const totalFaturamento =
    atendimentos
      .filter((a) => a.status === 'FINALIZADO')
      .reduce((acc, a) => acc + a.valorTotal, 0)
    ;

  if (loading && atendimentos.length === 0) return <Loading message="Carregando relatórios..." />;

  return (
    <View style={styles.screen}>
      <Header />
      <View style={styles.content}>

        <View style={styles.dateRow}>
          <TouchableOpacity style={styles.dateField} onPress={() => setPicker('inicio')}>
            <Calendar size={14} color={Colors.gradientEnd} />
            <View style={styles.dateTexts}>
              <Text style={styles.dateLabel}>De</Text>
              <Text style={styles.dateValue}>{fmtDisplay(dataInicio)}</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity style={styles.dateField} onPress={() => setPicker('fim')}>
            <Calendar size={14} color={Colors.gradientEnd} />
            <View style={styles.dateTexts}>
              <Text style={styles.dateLabel}>Até</Text>
              <Text style={styles.dateValue}>{fmtDisplay(dataFim)}</Text>
            </View>
          </TouchableOpacity>
        </View>

        {picker !== null && (
          <DateTimePicker
            value={picker === 'inicio' ? dataInicio : dataFim}
            mode="date"
            display={Platform.OS === 'ios' ? 'inline' : 'default'}
            onChange={onPickerChange}
            maximumDate={new Date()}
          />
        )}

        {/* <View style={styles.filtersToggleRow}>
          <TouchableOpacity
            style={styles.filterToggleBtn}
            onPress={() => {
              setShowSearchAndStatus((v) => {
                const next = !v;
                if (!next) setShowStatusFilter(false);
                return next;
              });
            }}
          >
            <Text style={styles.filterToggleText}>{showSearchAndStatus ? 'Ocultar filtros' : 'Mostrar filtros'}</Text>
          </TouchableOpacity>
        </View> */}

        {showSearchAndStatus && (
          <>
            {/* <View style={styles.searchRow}>
              <SearchInput value={search} onChangeText={setSearch} placeholder="Cliente, profissional, serviço..." />
            </View> */}

            <View style={styles.topRow}>
              <View style={styles.selectWrap}>
                <TouchableOpacity style={styles.selectBtn} onPress={() => setShowFilter((v) => !v)}>
                  <Text style={styles.selectValue}>{filter === 'Todos' ? 'Todos' : returnStatus(filter)}</Text>
                  <ChevronDown size={16} color={Colors.dark2} />
                </TouchableOpacity>
                {showFilter && (
                  <View style={styles.dropdown}>
                    {FILTERS.map((f) => (
                      <TouchableOpacity
                        key={f}
                        style={[styles.dropdownItem, filter === f && styles.dropdownItemActive]}
                        onPress={() => { setFilter(f); setShowFilter(false); }}
                      >
                        <Text style={[styles.dropdownText, filter === f && styles.dropdownTextActive]}>{f === 'Todos' ? 'Todos' : returnStatus(f)}</Text>
                        {filter === f && <Check size={14} color={Colors.white} />}
                      </TouchableOpacity>
                    ))}
                  </View>
                )}
              </View>
            </View>
          </>
        )}

        <View style={styles.kpiRow}>
          <KPIcard
            title="Atendimentos"
            value={atendimentos.length}
            icon={<Users size={22} color={Colors.white} />}
            gradientColors={[Colors.gradientStart, Colors.gradientEnd]}
            style={styles.kpi}
          />

          <KPIcard
            title="Faturamento"
            value={totalFaturamento}
            icon={<DollarSign size={22} color={Colors.white} />}
            gradientColors={[Colors.accent2, '#A8882C']}
            style={styles.kpi}
          />
        </View>

        {!loading ? (<FlatList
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
          renderItem={({ item }) => <AtendimentoCard key={item.id} atendimento={item} onPress={() => {
            setSelected(item)
            console.log("selecionado: ", item)
          }} />}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.list}
          ListEmptyComponent={<Text style={styles.empty}>Nenhum atendimento encontrado.</Text>}
        />) : (
          <Loading message="Buscando atendimentos..." />
        )}
      </View>

      <CustomModal visible={!!selected} title="Detalhes do Atendimento" onClose={() => setSelected(null)}>
        {selected && <DetalhesModal item={selected} onClose={() => setSelected(null)} />}
      </CustomModal>
    </View>
  );
}

function RelatorioRow({ item, onDetalhes }: { item: IAtendimento; onDetalhes: () => void }) {
  return (
    <View style={styles.row}>
      <View style={styles.rowMain}>
        <Text style={styles.rowCliente}>{item.cliente}</Text>
        <StatusBadge status={item.status} />
      </View>
      <Text style={styles.rowInfo}>{item.servicos?.map((i) => i.servicoDescricao).join(', ')} · {[...new Set(item.servicos.map((i) => i.usuarioNome))].join(', ')}</Text>
      <Text style={styles.rowInfo}>{formatarDataHora(item.dataCriacao)}</Text>
      <View style={styles.rowFooter}>
        <Text style={styles.rowValor}>R$ {item.servicos?.reduce((a, i) => a + i.valorTotal, 0).toFixed(2)}</Text>
        <TouchableOpacity style={styles.detailsBtn} onPress={onDetalhes}>
          <FileText size={13} color={Colors.gradientEnd} />
          <Text style={styles.detailsBtnText}>Detalhes</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

function DetalhesModal({
  item,
  onClose,
}: {
  item: IAtendimento;
  onClose: () => void;
}) {
  const valorTotal =
    item.servicos?.reduce(
      (acc, servico) => acc + servico.valorTotal,
      0
    ) || 0;

  return (
    <View style={modal.container}>
      <LinearGradient
        colors={[Colors.dark1, Colors.dark1]}
        style={modal.banner}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <Text style={modal.bannerName}>
          {item.cliente}
        </Text>

        <StatusBadge status={item.status} />
      </LinearGradient>

      <View style={modal.body}>
        <DetalheRow
          icon={
            <Calendar
              size={16}
              color={Colors.accent1}
            />
          }
          label="Data de criação"
          value={formatarDataHora(item.dataCriacao)}
        />

        <View style={modal.servicosContainer}>
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              marginBottom: 8,
            }}
          >
            <Scissors
              size={16}
              color={Colors.gradientEnd}
            />

            <Text
              style={[
                modal.rowLabel,
                { marginLeft: 8 },
              ]}
            >
              Serviços
            </Text>
          </View>

          {item.servicos?.map((servico, index) => (
            <View
              key={`${servico.id}-${index}`}
              style={modal.servicoItem}
            >
              <View style={modal.servicoLeft}>
                <Scissors
                  size={13}
                  color={Colors.gradientEnd}
                />

                <View style={modal.servicoInfo}>
                  <Text style={modal.servicoNome}>
                    {servico.servicoDescricao}
                  </Text>

                  <View
                    style={{
                      flexDirection: "row",
                      alignItems: "center",
                    }}
                  >
                    <User
                      size={10}
                      color={Colors.dark1}
                    />

                    <Text
                      style={
                        modal.servicoProfissional
                      }
                    >
                      {" "}
                      {servico.usuarioNome}
                    </Text>
                  </View>
                </View>
              </View>

              <Text style={modal.servicoValor}>
                {formatarReais(
                  servico.valorTotal
                )}
              </Text>
            </View>
          ))}
        </View>

        <DetalheRow
          icon={
            <DollarSign
              size={16}
              color={Colors.statusAndamento}
            />
          }
          label="Valor Total"
          value={formatarReais(valorTotal)}
          highlight
        />
      </View>

      <GradientButton
        label="Fechar"
        onPress={onClose}
        style={modal.btn}
      />
    </View>
  );
}

function DetalheRow({ icon, label, value, highlight = false }: { icon: React.ReactNode; label: string; value: string; highlight?: boolean }) {
  return (
    <View style={modal.row}>
      <View style={modal.rowIcon}>{icon}</View>
      <View style={modal.rowTexts}>
        <Text style={modal.rowLabel}>{label}</Text>
        <Text style={[modal.rowValue, highlight && modal.rowValueHighlight]}>{value}</Text>
      </View>
    </View>
  );
}
