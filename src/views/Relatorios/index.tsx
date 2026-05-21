import React, { useMemo, useEffect, useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, Platform } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import DateTimePicker, { DateTimePickerEvent } from '@react-native-community/datetimepicker';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '../../redux/store';
import { fetchAtendimentos } from '../../redux/reducers/atendimentoReducer';
import { Header } from '../../components/Header/Header';
import { StatusBadge } from '../../components/Badges/StatusBadge';
import { SearchInput } from '../../components/Inputs/SearchInput';
import { GradientButton } from '../../components/Buttons/GradientButton';
import { CustomModal } from '../../components/Modal/CustomModal';
import { Loading } from '../../components/Loading/Loading';
import { IAtendimento, AtendimentoStatus } from '../../core/models/interfaces/IAtendimento';
import { Colors } from '../../core/config/appConfig';
import { BarChart2, User, Scissors, Calendar, Clock, DollarSign, FileText } from 'lucide-react-native';
import { styles, modal } from './styles';

function fmt(d: Date): string {
  return d.toISOString().split('T')[0];
}

function fmtDisplay(d: Date): string {
  const dd = String(d.getDate()).padStart(2, '0');
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  return `${dd}/${mm}/${d.getFullYear()}`;
}

const STATUS_FILTERS: (AtendimentoStatus | 'Todos')[] = ['Todos', 'Em andamento', 'Agendado', 'Finalizado', 'Cancelado'];

export function RelatoriosScreen() {
  const dispatch = useDispatch<AppDispatch>();
  const { list, loading } = useSelector((state: RootState) => state.atendimento);

  const today = new Date();
  const [dataInicio, setDataInicio] = useState(today);
  const [dataFim, setDataFim] = useState(today);
  const [picker, setPicker] = useState<'inicio' | 'fim' | null>(null);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<AtendimentoStatus | 'Todos'>('Todos');
  const [showStatusFilter, setShowStatusFilter] = useState(false);
  const [selected, setSelected] = useState<IAtendimento | null>(null);
  const [showSearchAndStatus, setShowSearchAndStatus] = useState(true);


  useEffect(() => { dispatch(fetchAtendimentos()); }, []);

  function onPickerChange(event: DateTimePickerEvent, date?: Date) {
    if (Platform.OS === 'android') setPicker(null);
    if (event.type === 'dismissed' || !date) return;
    if (picker === 'inicio') setDataInicio(date);
    else setDataFim(date);
  }

  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    const inicio = fmt(dataInicio);
    const fim = fmt(dataFim);
    return list.filter((a) => {
      const matchText =
        !q ||
        a.cliente.toLowerCase().includes(q) ||
        a.itens.some(
          (i) =>
            i.profissional.toLowerCase().includes(q) ||
            i.servico.nome.toLowerCase().includes(q),
        );
      const matchStatus = statusFilter === 'Todos' || a.status === statusFilter;
      return matchText && matchStatus && a.data >= inicio && a.data <= fim;
    });
  }, [list, search, dataInicio, dataFim, statusFilter]);

  const totalFaturamento =
    statusFilter === 'Todos' || statusFilter === 'Finalizado'
      ? filtered
          .filter((a) => a.status === 'Finalizado')
          .reduce((acc, a) => acc + a.itens.reduce((s, i) => s + i.servico.valor, 0), 0)
      : 0;


  if (loading && list.length === 0) return <Loading message="Carregando relatórios..." />;

  return (
    <View style={styles.screen}>
      <Header />
      <View style={styles.content}>

        <View style={styles.summaryCard}>
          <BarChart2 size={20} color={Colors.gradientEnd} />
          <View style={styles.summaryInfo}>
            <Text style={styles.summaryLabel}>Registros</Text>
            <Text style={styles.summaryValue}>{filtered.length}</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.summaryInfo}>
            <Text style={styles.summaryLabel}>Faturamento</Text>
            <Text style={styles.summaryValue}>R$ {totalFaturamento.toFixed(2)}</Text>
          </View>
        </View>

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

        <View style={styles.filtersToggleRow}>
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
        </View>

        {showSearchAndStatus && (
          <>
            <View style={styles.searchRow}>
              <SearchInput value={search} onChangeText={setSearch} placeholder="Cliente, profissional, serviço..." />
            </View>

            <View style={styles.statusSelectRow}>

          <TouchableOpacity
            style={styles.statusSelectBtn}
            onPress={() => setShowStatusFilter((v) => !v)}
          >
            <Text style={styles.statusSelectValue}>{statusFilter}</Text>
            <View style={styles.statusSelectChevron} />
          </TouchableOpacity>

          {showStatusFilter && (
            <View style={styles.statusDropdown}>
              {STATUS_FILTERS.map((s) => (
                <TouchableOpacity
                  key={s}
                  style={[
                    styles.statusDropdownItem,
                    statusFilter === s && styles.statusDropdownItemActive,
                  ]}
                  onPress={() => {
                    setStatusFilter(s);
                    setShowStatusFilter(false);
                  }}
                >
                  <Text
                    style={[
                      styles.statusDropdownText,
                      statusFilter === s && styles.statusDropdownTextActive,
                    ]}
                  >
                    {s}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          )}
        </View>
          </>
        )}


        <FlatList
          data={filtered}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <RelatorioRow item={item} onDetalhes={() => setSelected(item)} />}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.list}
          ListEmptyComponent={<Text style={styles.empty}>Nenhum resultado encontrado.</Text>}
        />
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
      <Text style={styles.rowInfo}>{item.itens.map((i) => i.servico.nome).join(', ')} · {[...new Set(item.itens.map((i) => i.profissional))].join(', ')}</Text>
      <Text style={styles.rowInfo}>{item.data} às {item.horario}</Text>
      <View style={styles.rowFooter}>
        <Text style={styles.rowValor}>R$ {item.itens.reduce((a, i) => a + i.servico.valor, 0).toFixed(2)}</Text>
        <TouchableOpacity style={styles.detailsBtn} onPress={onDetalhes}>
          <FileText size={13} color={Colors.gradientEnd} />
          <Text style={styles.detailsBtnText}>Detalhes</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

function DetalhesModal({ item, onClose }: { item: IAtendimento; onClose: () => void }) {
  return (
    <View style={modal.container}>
      <LinearGradient colors={[Colors.gradientStart, Colors.gradientEnd]} style={modal.banner} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}>
        <Text style={modal.bannerName}>{item.cliente}</Text>
        <StatusBadge status={item.status} />
      </LinearGradient>
      <View style={modal.body}>
        <DetalheRow icon={<Scissors size={16} color={Colors.gradientEnd} />} label="Serviços" value={item.itens.map((i) => `${i.servico.nome} (${i.profissional})`).join(', ')} />
        <DetalheRow icon={<Calendar size={16} color={Colors.accent1} />} label="Data" value={item.data} />
        <DetalheRow icon={<Clock size={16} color={Colors.dark1} />} label="Horário" value={item.horario} />
        <DetalheRow icon={<DollarSign size={16} color={Colors.statusAndamento} />} label="Valor" value={`R$ ${item.itens.reduce((a, i) => a + i.servico.valor, 0).toFixed(2)}`} highlight />
      </View>
      <GradientButton label="Fechar" onPress={onClose} style={modal.btn} />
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
