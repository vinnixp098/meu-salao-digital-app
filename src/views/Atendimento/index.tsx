import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  TextInput,
  Alert,
  ActivityIndicator,
  ScrollView,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '../../redux/store';
import { Header } from '../../components/Header/Header';
import { AtendimentoCard } from '../../components/Cards/AtendimentoCard';
import { SearchInput } from '../../components/Inputs/SearchInput';
import { StatusBadge } from '../../components/Badges/StatusBadge';
import { CustomModal } from '../../components/Modal/CustomModal';
import { Loading } from '../../components/Loading/Loading';
import { GradientButton } from '../../components/Buttons/GradientButton';
import { IAtendimento, IServicoItem, AtendimentoStatus, IServico } from '../../core/models/interfaces/IAtendimento';
import { Colors, Spacing } from '../../core/config/appConfig';
import { Plus, User, Scissors, Calendar, Clock, DollarSign, ChevronLeft, ChevronDown, Check, Trash2 } from 'lucide-react-native';
import { styles, si, form_s, conf } from './styles';
import { buscarAtendimentosService } from '@/core/services/atendimento/atendimentoService';
import { buscaUltimosAtendimentosService } from '@/core/services/dashboard/atendimentosService';
import { formatarReais } from '@/utils/formateReal';
import { formatarDataHora } from '@/utils/formateDate';
import { changeStatusService } from '@/core/services/atendimento/changeStatusService';
import { returnStatus } from '@/utils/returnStatus';
import { setNotificator } from '@/redux/reducers/appReducer';
import { listUsersService } from '@/core/services/user/listUsersService';
import { buscarServicosService } from '@/core/services/atendimento/buscarServicosService';

const FILTERS: (AtendimentoStatus | 'Todos')[] = ['Todos', 'EM_ANDAMENTO', 'AGENDADO'];
const STATUS_OPTIONS: AtendimentoStatus[] = ['EM_ANDAMENTO', 'AGENDADO', 'FINALIZADO', 'CANCELADO'];
const STATUS_CREATE: AtendimentoStatus[] = ['EM_ANDAMENTO', 'AGENDADO'];

const FORM_INITIAL: IAtendimento = {
  cliente: '',
  servicos: [],
  dataAgendamento: '',
  dataCriacao: '',
  status: 'AGENDADO',
  id: '',
  valorTotal: 0
};
interface IProfissional {
  id: number,
  nome: string;
  empresa_id: number;
  perfil: string
}
const STEPS_BASE = ['Cliente', 'Serviço', 'Confirmação'];
const STEPS_AGENDADO = ['Cliente', 'Serviço', 'Data & Hora', 'Confirmação'];

export function AtendimentoScreen() {
  const dispatch = useDispatch<AppDispatch>();
  const { user } = useSelector((state: RootState) => state.auth);

  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<AtendimentoStatus | 'Todos'>('Todos');
  const [showFilter, setShowFilter] = useState(false);
  const [showSearchAndStatus, setShowSearchAndStatus] = useState(true);
  const [selected, setSelected] = useState<IAtendimento | null>(null);
  const [addingServico, setAddingServico] = useState(false);
  const [showCreate, setShowCreate] = useState(false);
  const [step, setStep] = useState(0);
  const [form, setForm] = useState<IAtendimento>(FORM_INITIAL);
  const [saving, setSaving] = useState(false);
  const [atendimentos, setAtendimentos] = useState<IAtendimento[]>()
  const [servicosData, setServicos] = useState<IServico[]>()
  const [profissionais, setProfissionais] = useState<IProfissional[]>();
  const [profissional, setProfissional] = useState<IProfissional>();
  const [loading, setLoading] = useState<boolean>(false)

  useEffect(() => {
    handleBuscarAtendimentos();
  }, [filter]);

  useEffect(() => {
    handleBuscarServicos();
    handleBuscarProfissionais();
  }, []);

  const handleBuscarAtendimentos = async () => {
    setLoading(true)
    const response = await buscaUltimosAtendimentosService(user?.empresaId, filter == "Todos" ? null : filter);
    if (response.data) {
      setAtendimentos(response.data.filter((a: IAtendimento) => a.status != "FINALIZADO" && a.status != "CANCELADO"))
    }
    setLoading(false)
  }

  const handleBuscarServicos = async () => {
    const response = await buscarServicosService(user?.empresaId);
    console.log("SERVIÇOS:", response.data);
    if (response.data) {
      setServicos(response.data)
    }
  }

  const handleBuscarProfissionais = async () => {
    const response = await listUsersService(user?.empresaId);
    if (response.data) {
      setProfissionais(response.data)
    }
  }

  const filtered = atendimentos?.filter((a) => {
    const matchFilter = filter === 'Todos' || a.status === filter;
    // console.log("filtrados: ", atendimentos)
    return matchFilter;
  });

  const handleStatusChange = (status: AtendimentoStatus) => {
    console.log("status: ", status);
    if (!selected) return;
    if (status === 'FINALIZADO') {
      Alert.alert('Finalizar atendimento', 'Deseja finalizar este atendimento?', [
        { text: 'Não', style: 'cancel' },
        { text: 'Finalizar', onPress: () => confirmStatusChange('FINALIZADO') },
      ]);
      return;
    }
    if (status === 'CANCELADO') {
      Alert.alert('Cancelar atendimento', 'Deseja cancelar este atendimento?', [
        { text: 'Não', style: 'cancel' },
        { text: 'Cancelar', style: 'destructive', onPress: () => confirmStatusChange('CANCELADO') },
      ]);
      return;
    }
    confirmStatusChange(status);
  }

  async function confirmStatusChange(status: AtendimentoStatus) {
    console.log("status: ", status);
    if (!selected) return;
    const response = changeStatusService(selected.id, status);
    // console.log("response: ", response)
    if (!response) {

    }
    setSelected((prev) => (prev ? { ...prev, status } : null));
  }

  async function handleAddServico(item: IServicoItem) {
    if (!selected) return;
    // const result = await dispatch(addServicoToAtendimento({ id: selected.id, item }));
    // if (addServicoToAtendimento.fulfilled.match(result)) {
    //   setSelected(result.payload);
    // }
  }

  // async function handleRemoveServico(nomeServico: string) {
  //   if (!selected) return;
  //   const result = await dispatch(removeServicoFromAtendimento({ id: selected.id, nomeServico }));
  //   if (removeServicoFromAtendimento.fulfilled.match(result)) {
  //     setSelected(result.payload);
  //   }
  // }

  function openCreate() {
    setForm(FORM_INITIAL);
    setStep(0);
    setShowCreate(true);
  }

  const isAgendado = form.status === 'AGENDADO';
  const steps = isAgendado ? STEPS_AGENDADO : STEPS_BASE;
  const lastStep = steps.length - 1;

  function nextStep() {
    if (step === 0 && !form.cliente.trim()) {
      Alert.alert('Atenção', 'Informe o nome do cliente.');
      return;
    }
    if (step === 1 && form.servicos.length === 0) {
      Alert.alert('Atenção', 'Adicione ao menos um serviço com profissional.');
      return;
    }
    if (step === 1 && form.servicos.some((i) => !i.usuarioNome)) {
      Alert.alert('Atenção', 'Selecione o profissional para cada serviço.');
      return;
    }
    if (isAgendado && step === 2) {
      if (!form.dataAgendamento.trim() || !form.dataAgendamento.trim()) { Alert.alert('Atenção', 'Informe data e horário.'); return; }
    }
    setStep((s) => s + 1);
  }

  // async function handleSave() {
  //   setSaving(true);
  //   const novo: NovoAtendimento = {
  //     cliente: form.cliente.trim(),
  //     itens: form.itens,
  //     // Para status inicial “Em andamento”, ainda precisamos preencher data/hora
  //     data: form.data.trim(),
  //     horario: form.horario.trim(),
  //     status: form.status,
  //   };
  //   await dispatch(addAtendimento(novo));
  //   setSaving(false);
  //   setShowCreate(false);
  // }

  // if (loading && list.length === 0) return <Loading message="Carregando atendimentos..." />;

  function StepIndicator({ current, steps }: { current: number; steps: string[] }) {
    return (
      <View style={si.container}>
        {steps.map((label, i) => (
          <React.Fragment key={label}>
            <View style={si.item}>
              <View style={[si.dot, i <= current && si.dotActive, i < current && si.dotDone]}>
                {i < current ? <Check size={12} color={Colors.white} /> : <Text style={[si.dotText, i === current && si.dotTextActive]}>{i + 1}</Text>}
              </View>
              <Text style={[si.label, i === current && si.labelActive]}>{label}</Text>
            </View>
            {i < steps.length - 1 && <View style={[si.line, i < current && si.lineDone]} />}
          </React.Fragment>
        ))}
      </View>
    );
  }

  function StepCliente({ form, setForm }: { form: IAtendimento; setForm: React.Dispatch<React.SetStateAction<IAtendimento>> }) {
    return (
      <View style={form_s.container}>
        <View style={form_s.iconHeader}>
          <User size={28} color={Colors.gradientEnd} />
          <Text style={form_s.stepTitle}>Dados do Cliente</Text>
        </View>
        <Field label="Nome do cliente" placeholder="Nome do cliente" value={form.cliente} onChangeText={(v) => setForm((f) => ({ ...f, cliente: v }))} />
      </View>
    );
  }



  function StepServico({
    form,
    setForm,
  }: {
    form: IAtendimento;
    setForm: React.Dispatch<React.SetStateAction<IAtendimento>>;
  }) {
    const [servicoSelecionado, setServicoSelecionado] =
      useState<IServico | null>(null);

    function toggleServico(servico: IServico) {
      setForm((f) => ({
        ...f,
        servicos: [
          ...f.servicos,
          {
            id: 0,
            atendimentoId: 0,
            empresaId: profissional?.empresa_id,
            servicoId: servico.id,
            usuarioId: profissional?.id,
            servicoDescricao: servico.descricao,
            valorTotal: servico.valor,
            usuarioNome: profissional?.nome,
          } as IServicoItem,
        ],
      }));

      setServicoSelecionado((prev) =>
        prev?.id === servico.id ? null : servico
      );
    }

    function setProfissional(
      nomeServico: string,
      profissional: string
    ) {
      setForm((f) => ({
        ...f,
        servicos: f.servicos.map((i) =>
          i.servicoDescricao === nomeServico
            ? {
              ...i,
              usuarioNome: profissional,
            }
            : i
        ),
      }));
    }

    const total = form.servicos.reduce(
      (acc, item) => acc + item.valorTotal,
      0
    );

    return (
      <ScrollView
        style={form_s.container}
        showsVerticalScrollIndicator={false}
      >
        <View style={form_s.iconHeader}>
          <Scissors size={28} color={Colors.gradientEnd} />
          <Text style={form_s.stepTitle}>
            Serviços & Profissionais
          </Text>
        </View>

        <Text style={form_s.label}>
          Serviços (selecione um ou mais)
        </Text>

        <View style={form_s.chipGroup}>
          {servicosData?.map((s) => {
            const active = form.servicos.some(
              (i) => i.servicoDescricao === s.descricao
            );

            return (
              <TouchableOpacity
                key={s.id}
                style={[
                  form_s.chip,
                  active && form_s.chipActive,
                ]}
                onPress={() => toggleServico(s)}
              >
                <Text
                  style={[
                    form_s.chipText,
                    active && form_s.chipTextActive,
                  ]}
                >
                  {s.descricao} · R$ {s.valor}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {form.servicos.length > 0 && (
          <>
            <Text style={form_s.label}>
              Profissional por serviço
            </Text>

            {form.servicos.map((item) => (
              <View
                key={item.id}
                style={{ marginBottom: Spacing.sm }}
              >
                <Text
                  style={[
                    form_s.label,
                    { marginBottom: 4 },
                  ]}
                >
                  {item.servicoDescricao}
                </Text>

                <View style={form_s.chipGroup}>
                  {profissionais?.map((p) => (
                    <TouchableOpacity
                      key={p.id}
                      style={[
                        form_s.chip,
                        item.usuarioNome === p.nome &&
                        form_s.chipActive,
                      ]}
                      onPress={() =>
                        setProfissional(
                          item.servicoDescricao,
                          p.nome
                        )
                      }
                    >
                      <Text
                        style={[
                          form_s.chipText,
                          item.usuarioNome === p.nome &&
                          form_s.chipTextActive,
                        ]}
                      >
                        {p.nome}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>
            ))}
          </>
        )}

        {total > 0 && (
          <Text style={form_s.totalText}>
            Total: R$ {total.toFixed(2)}
          </Text>
        )}

        <Text style={form_s.label}>Status</Text>

        <View style={form_s.chipGroup}>
          {STATUS_CREATE.map((s) => (
            <TouchableOpacity
              key={s}
              style={[
                form_s.chip,
                form.status === s && form_s.chipActive,
              ]}
              onPress={() =>
                setForm((f) => ({
                  ...f,
                  status: s,
                }))
              }
            >
              <Text
                style={[
                  form_s.chipText,
                  form.status === s &&
                  form_s.chipTextActive,
                ]}
              >
                {s}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    );
  }

  function AddServicoPanel({
    itensExistentes,
    onAdd,
    onCancel,
  }: {
    itensExistentes: IServicoItem[];
    onAdd: (item: IServico) => void;
    onCancel: () => void;
  }) {
    const [servico, setServico] = useState<IServico | null>(null);
    const [profissionais, setProfissionais] = useState<IProfissional[]>()


    const { user } = useSelector((state: RootState) => state.auth);



    const disponiveis = servicosData?.filter((s) => !itensExistentes.some((i) => i.servicoDescricao === s.descricao));

    return (
      <View style={{ marginBottom: Spacing.sm }}>
        <Text style={form_s.label}>Serviço</Text>
        <View style={form_s.chipGroup}>
          {disponiveis?.map((s) => (
            <TouchableOpacity key={s.id} style={[form_s.chip, servico?.descricao === s.descricao && form_s.chipActive]} onPress={() => setServico(s)}>
              <Text style={[form_s.chipText, servico?.descricao === s.descricao && form_s.chipTextActive]}>{s.descricao} · R$ {s.valor}</Text>
            </TouchableOpacity>
          ))}
        </View>
        {servico && (
          <>
            <Text style={form_s.label}>Profissional</Text>
            <View style={form_s.chipGroup}>
              {profissionais?.map((p) => (
                <TouchableOpacity key={p.id} style={[form_s.chip, profissional?.id === p.id && form_s.chipActive]} onPress={() => setProfissional(p)}>
                  <Text style={[form_s.chipText, profissional === p && form_s.chipTextActive]}>{p.nome}</Text>
                </TouchableOpacity>
              ))}
            </View>
            <View style={{ flexDirection: 'row', gap: Spacing.sm }}>
              <TouchableOpacity style={styles.addServicoBtn} onPress={onCancel}>
                <Text style={styles.addServicoBtnText}>Cancelar</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.addServicoBtn, !profissional && { opacity: 0.4 }]}
                onPress={() => profissional && onAdd(servico)}
                disabled={!profissional}
              >
                <Plus size={14} color={Colors.gradientEnd} />
                <Text style={styles.addServicoBtnText}>Confirmar</Text>
              </TouchableOpacity>
            </View>
          </>
        )}
      </View>
    );
  }

  function StepDataHora({ form, setForm }: { form: IAtendimento; setForm: React.Dispatch<React.SetStateAction<IAtendimento>> }) {
    function maskDate(raw: string) {
      const d = raw.replace(/\D/g, '').slice(0, 8);
      if (d.length > 4) return d.slice(0, 2) + '/' + d.slice(2, 4) + '/' + d.slice(4);
      if (d.length > 2) return d.slice(0, 2) + '/' + d.slice(2);
      return d;
    }
    function maskTime(raw: string) {
      const d = raw.replace(/\D/g, '').slice(0, 4);
      return d.length > 2 ? d.slice(0, 2) + ':' + d.slice(2) : d;
    }

    return (
      <View style={form_s.container}>
        <View style={form_s.iconHeader}>
          <Calendar size={28} color={Colors.gradientEnd} />
          <Text style={form_s.stepTitle}>Data & Horário</Text>
        </View>
        <View style={form_s.fieldWrap}>
          <Text style={form_s.label}>Data</Text>
          <View style={form_s.inputRow}>
            <Calendar size={16} color={Colors.gradientEnd} style={form_s.inputIcon} />
            <TextInput style={form_s.inputWithIcon} placeholder="DD/MM/AAAA" placeholderTextColor="rgba(74,64,53,0.35)" value={form.dataAgendamento} onChangeText={(v) => setForm((f) => ({ ...f, data: maskDate(v) }))} keyboardType="numeric" maxLength={10} />
          </View>
        </View>
        {/* <View style={form_s.fieldWrap}>
        <Text style={form_s.label}>Horário</Text>
        <View style={form_s.inputRow}>
          <Clock size={16} color={Colors.gradientEnd} style={form_s.inputIcon} />
          <TextInput style={form_s.inputWithIcon} placeholder="HH:MM" placeholderTextColor="rgba(74,64,53,0.35)" value={form.horario} onChangeText={(v) => setForm((f) => ({ ...f, horario: maskTime(v) }))} keyboardType="numeric" maxLength={5} />
        </View>
      </View> */}
      </View>
    );
  }

  function StepConfirmacao({ form }: { form: IAtendimento }) {
    return (
      <View style={form_s.container}>
        <View style={form_s.iconHeader}>
          <Check size={28} color={Colors.accent1} />
          <Text style={form_s.stepTitle}>Confirmar Agendamento</Text>
        </View>
        <LinearGradient colors={[Colors.gradientStart, Colors.gradientEnd]} style={conf.banner} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}>
          <Text style={conf.bannerName}>{form.cliente}</Text>
          <StatusBadge status={form.status} />
        </LinearGradient>
        {/* <View style={conf.rows}>
        {form.itens.map((item) => (
          <ConfRow
            key={item.servico.nome}
            icon={<Scissors size={15} color={Colors.gradientEnd} />}
            label={item.servico.nome}
            value={`${item.profissional} · R$ ${item.servico.valor.toFixed(2)}`}
          />
        ))}
        {form.status === 'AGENDADO' && (
          <>
            <ConfRow icon={<Calendar size={15} color={Colors.accent1} />} label="Data" value={form.data} />
            <ConfRow icon={<Clock size={15} color={Colors.dark1} />} label="Horário" value={form.horario} />
          </>
        )}
        <ConfRow icon={<DollarSign size={15} color={Colors.statusAndamento} />} label="Valor" value={`R$ ${form.itens.reduce((a, i) => a + i.servico.valor, 0).toFixed(2)}`} highlight />
      </View> */}
      </View>
    );
  }

  function ConfRow({ icon, label, value, highlight = false }: { icon: React.ReactNode; label: string; value: string; highlight?: boolean }) {
    return (
      <View style={conf.row}>
        <View style={conf.rowIcon}>{icon}</View>
        <View>
          <Text style={conf.rowLabel}>{label}</Text>
          <Text style={[conf.rowValue, highlight && conf.rowValueHL]}>{value}</Text>
        </View>
      </View>
    );
  }

  function Field({ label, placeholder, value, onChangeText, keyboardType }: {
    label: string; placeholder: string; value: string; onChangeText: (v: string) => void; keyboardType?: any;
  }) {
    return (
      <View style={form_s.fieldWrap}>
        <Text style={form_s.label}>{label}</Text>
        <TextInput style={form_s.input} placeholder={placeholder} placeholderTextColor="rgba(74,64,53,0.35)" value={value} onChangeText={onChangeText} keyboardType={keyboardType} />
      </View>
    );
  }

  function Row({ label, value }: { label: string; value: string }) {
    return (
      <View style={styles.row}>
        <Text style={styles.rowLabel}>{label}</Text>
        <Text style={styles.rowValue}>{value}</Text>
      </View>
    );
  }

  return (
    <View style={styles.screen}  >
      <Header />
      <View style={styles.content}>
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

          <TouchableOpacity style={styles.addBtn} onPress={openCreate}>
            <LinearGradient colors={[Colors.gradientStart, Colors.gradientEnd]} style={styles.addBtnGradient} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}>
              <Plus size={22} color={Colors.white} />
            </LinearGradient>
          </TouchableOpacity>
        </View>

        {!loading ? (<FlatList
          data={filtered}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <AtendimentoCard key={item.id} atendimento={item} onPress={setSelected} />}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.list}
          ListEmptyComponent={<Text style={styles.empty}>Nenhum atendimento encontrado.</Text>}
        />) : (
          <Loading message="Buscando atendimentos..." />
        )}
      </View>

      <CustomModal visible={!!selected} title="Detalhes do Atendimento" onClose={() => { setSelected(null); setAddingServico(false); }} footer={<GradientButton label="Fechar" onPress={() => { setSelected(null); setAddingServico(false); }} />}>
        {selected && (
          <View style={styles.modalContent}>
            <Row label="Cliente" value={selected.cliente} />
            <Row label="Serviços" value="" />
            <View style={styles.servicosList}>
              {selected.servicos.map((item) => (
                <View key={item.id} style={styles.servicosListItem}>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.servicosListNome}>{item.servicoDescricao}</Text>
                    <Text style={[styles.servicosListNome, { fontSize: 11, color: Colors.dark2 }]}>{item.usuarioNome}</Text>
                  </View>
                  <Text style={styles.servicosListValor}>{formatarReais(item.valorTotal)}</Text>
                  {selected.status === 'EM_ANDAMENTO' && selected.servicos.length > 1 && (
                    <TouchableOpacity onPress={() =>
                      () => {
                        // handleRemoveServico(item.usuarioNome)
                      }
                    } hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
                      <Trash2 size={14} color={Colors.dark2} />
                    </TouchableOpacity>
                  )}
                </View>
              ))}
            </View>
            <Row label="Valor" value={formatarReais(selected.valorTotal)} />
            <Row label="Data" value={formatarDataHora(selected.dataCriacao) || "N/A"} />
            {selected.status === 'AGENDADO' && <Row label="Data agendada" value={formatarDataHora(selected.dataAgendamento) || "N/A"} />}
            {/* <Row label="Horário" value={selected.horario} /> */}
            <View style={styles.statusRow}>
              <Text style={styles.rowLabel}>Status atual</Text>
              <StatusBadge status={selected.status} />
            </View>

            {selected.status === 'EM_ANDAMENTO' && (
              <>
                <Text style={styles.changeLabel}>Adicionar serviço:</Text>
                {addingServico ? (
                  <AddServicoPanel
                    itensExistentes={selected.servicos}
                    onAdd={(item: any) => () => {
                      console.log(item)
                      { handleAddServico(item); setAddingServico(false); }
                    }}
                    onCancel={() => setAddingServico(false)}
                  />
                ) : (
                  <TouchableOpacity style={styles.addServicoBtn} onPress={() => setAddingServico(true)}>
                    <Plus size={14} color={Colors.gradientEnd} />
                    <Text style={styles.addServicoBtnText}>Adicionar serviço</Text>
                  </TouchableOpacity>
                )}

                <Text style={styles.changeLabel}>Alterar status:</Text>
                <TouchableOpacity
                  style={styles.finalizarBtn}
                  onPress={() => {
                    console.log("finalizar atendimento")
                    handleStatusChange('FINALIZADO');
                  }}
                >
                  <Check size={15} color={Colors.white} />
                  <Text style={styles.finalizarBtnText}>Finalizar atendimento</Text>
                </TouchableOpacity>
              </>
            )}

            {selected.status === 'AGENDADO' && (
              <>
                <Text style={styles.changeLabel}>Alterar status para:</Text>
                <View style={styles.statusOptions}>
                  {(['EM_ANDAMENTO', 'CANCELADO'] as AtendimentoStatus[]).map((s) => (
                    <TouchableOpacity key={s} style={[styles.statusOption, selected.status === s && styles.statusOptionActive]} onPress={() => {
                      handleStatusChange(s)
                    }}>
                      <Text style={[styles.statusOptionText, selected.status === s && styles.statusOptionTextActive]}>{returnStatus(s)}</Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </>
            )}
          </View>
        )}
      </CustomModal>

      <CustomModal
        visible={showCreate}
        title="Novo Atendimento"
        onClose={() => setShowCreate(false)}
        footer={
          <View style={styles.stepNav}>
            {step > 0 && (
              <TouchableOpacity style={styles.backBtn} onPress={() => setStep((s) => s - 1)}>
                <ChevronLeft size={18} color={Colors.dark1} />
                <Text style={styles.backBtnText}>Voltar</Text>
              </TouchableOpacity>
            )}
            <View style={styles.flex} />
            {step < lastStep ? (
              <GradientButton label="Próximo" onPress={nextStep} style={styles.nextBtn} />
            ) : (
              <TouchableOpacity style={styles.saveBtn} onPress={() => {
                // handleSave
              }} disabled={saving}>
                <LinearGradient colors={[Colors.accent1, '#5A8A6A']} style={styles.saveBtnGradient} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}>
                  {saving ? <ActivityIndicator color={Colors.white} /> : <><Check size={18} color={Colors.white} /><Text style={styles.saveBtnText}>Confirmar</Text></>}
                </LinearGradient>
              </TouchableOpacity>
            )}
          </View>
        }
      >
        <StepIndicator current={step} steps={steps} />
        {step === 0 && <StepCliente form={form} setForm={setForm} />}
        {step === 1 && <StepServico form={form} setForm={setForm} />}

        {isAgendado && step === 2 && <StepDataHora form={form} setForm={setForm} />}
        {step === lastStep && <StepConfirmacao form={form} />}
      </CustomModal>
    </View>
  );
}


