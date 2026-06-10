import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  TextInput,
  Alert,
  ActivityIndicator,
  ScrollView, Platform,
  RefreshControl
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
import { listUsersService } from '@/core/services/user/listUsersService';
import { buscarServicosService } from '@/core/services/atendimento/buscarServicosService';
import DateTimePicker, {
  DateTimePickerEvent,
} from "@react-native-community/datetimepicker";
import { criarAtendimentoService } from '@/core/services/atendimento/criarAtendimentoService';
import { associarServicoService } from '@/core/services/atendimento/associarServicoService';
import { IResponse } from '@/core/services/user/checkEmailService';
import { removeServicoService } from '@/core/services/atendimento/removeServicoServico';
import { setNotificator } from '@/redux/reducers/appReducer';

const FILTERS: (AtendimentoStatus | 'Todos')[] = ['Todos', 'EM_ANDAMENTO', 'AGENDADO'];
const STATUS_OPTIONS: AtendimentoStatus[] = ['EM_ANDAMENTO', 'AGENDADO', 'FINALIZADO', 'CANCELADO'];
const STATUS_CREATE: AtendimentoStatus[] = ['EM_ANDAMENTO', 'AGENDADO'];

const FORM_INITIAL: IAtendimento = {
  cliente: '',
  servicos: [],
  dataAgendamento: '',
  dataCriacao: '',
  status: 'AGENDADO',
  id: 0,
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
  const [novosServicos, setNovosServicos] = useState<IServicoItem[]>([]);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    handleBuscarAtendimentos();
    handleBuscarServicos();
    handleBuscarProfissionais();
  }, []);

  useEffect(() => {
    handleBuscarAtendimentos();
  }, [selected?.status]);

  useEffect(() => {
    handleBuscarAtendimentos();
  }, [filter]);

  useEffect(() => {
    handleBuscarAtendimentos();
    handleBuscarServicos();
    handleBuscarProfissionais();
  }, [refreshing]);

  const handleBuscarAtendimentos = async () => {
    setLoading(true)
    const response = await buscaUltimosAtendimentosService(user?.empresaId, filter == "Todos" ? null : filter, null, null);
    if (response.data) {
      setAtendimentos(response.data.filter((a: IAtendimento) => a.status != "FINALIZADO" && a.status != "CANCELADO"))
    }
    setLoading(false)
  }

  const handleBuscarServicos = async () => {
    const response = await buscarServicosService(user?.empresaId);
    console.log("SERVIÇOS:", response.data);
    if (response.data) {
      setServicos(response.data.filter((item: IServico) => {
        return item.ativo
      }))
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
        { text: 'Sim, cancelar', style: 'destructive', onPress: () => confirmStatusChange('CANCELADO') },
      ]);
      return;
    }
    confirmStatusChange(status);
  }

  async function confirmStatusChange(status: AtendimentoStatus) {
    console.log("status: ", status);
    if (!selected) return;
    const response = changeStatusService(selected?.id, status);
    console.log("response: ", response)
    // handleBuscarAtendimentos();
    setSelected((prev) => (prev?.id ? { ...prev, status } : null));
  }


  const handleRemoveServico = (servico: IServicoItem) => {
    Alert.alert('Remover serviço', 'Deseja remover este serviço do atendimento?', [
      { text: 'Não', style: 'cancel' },
      { text: 'Sim, remover', style: 'destructive', onPress: () => confirmRemove(servico) },
    ]);
  }

  async function confirmRemove(servico: IServicoItem) {
    if (!selected) return;

    const response = await removeServicoService(servico.id);

    if (response.status === "error") {
      dispatch(
        setNotificator({
          message: response.message,
          status: response.status,
          visible: true,
        })
      );
      return;
    }

    setSelected((prev) => {
      if (!prev) return null;

      const servicosAtualizados = prev.servicos.filter(
        (s) => s.id !== servico.id
      );

      return {
        ...prev,
        servicos: servicosAtualizados,
        valorTotal: servicosAtualizados.reduce(
          (acc, s) => acc + Number(s.valorTotal || 0),
          0
        ),
      };
    });

    dispatch(
      setNotificator({
        message: response.message,
        status: "success",
        visible: true,
      })
    );
  }

  async function handleAddServicos(itens: IServicoItem[]) {
    const response = await associarServicosAtendimento(
      selected?.id,
      itens
    );

    if (response.status === "error") {
      Alert.alert(
        "Erro",
        response.message
      );
      return;
    }

    const valorNovosServicos = itens.reduce(
      (acc, item) => acc + (item.valorTotal || 0),
      0
    );

    setSelected((prev) => {
      if (!prev) return prev;

      return {
        ...prev,
        servicos: [
          ...prev.servicos,
          ...itens,
        ],
        valorTotal: (prev.valorTotal || 0) + valorNovosServicos,
      };
    });

    setNovosServicos([]);

    Alert.alert(
      "Sucesso",
      response.message
    );

    console.log("response:", response);
  }

  function openCreate() {
    setForm(FORM_INITIAL);
    setStep(0);
    setShowCreate(true);
  }

  const onRefresh = async () => {
    try {
      setRefreshing(true);
      setTimeout(setRefreshing, 2000)
    } finally {
      setRefreshing(false);
    }
  };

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
      console.log("form.dataAgendamento: ", form.dataAgendamento)
      if (!form.dataAgendamento.trim()) { Alert.alert('Atenção', 'Informe data e horário.'); return; }
    }
    setStep((s) => s + 1);
  }

  async function handleSave() {
    setSaving(true);
    const total = form.servicos.reduce(
      (acc, item) => acc + item.valorTotal,
      0
    );
    const novo: IAtendimento = {
      cliente: form.cliente.trim(),
      servicos: form.servicos,
      valorTotal: total,
      dataAgendamento: form.dataAgendamento,
      status: form.dataAgendamento ? 'AGENDADO' : 'EM_ANDAMENTO',
    };
    const response = salvarAtendimento(novo);
    setSaving(false);
    setShowCreate(false);
  }
  async function salvarAtendimento(novo: IAtendimento) {
    try {
      setSaving(true);

      const empresaId = user?.empresaId;

      const atendimentoResponse = await criarAtendimentoService(novo, empresaId);

      console.log("id gerado:", atendimentoResponse.data);

      if (atendimentoResponse.status === "error") {
        Alert.alert("Erro", "Falha ao criar atendimento.");
        return;
      }

      await associarServicosAtendimento(
        atendimentoResponse.data,
        novo.servicos
      );

      setShowCreate(false);
      handleBuscarAtendimentos();
    } catch (error) {
      Alert.alert("Erro", "Falha ao salvar atendimento.");
      console.error(error);
    } finally {
      setSaving(false);
    }
  }

  const associarServicosAtendimento = async (
    atendimentoId: any,
    servicos: IServicoItem[]
  ): Promise<IResponse> => {
    try {
      const resultado = await Promise.all(
        servicos.map((servico) =>
          associarServicoService({
            atendimentoId,
            servicoId: servico.servicoId,
            usuarioId: servico.usuarioId,
            usuarioNome: servico.usuarioNome,
            valorTotal: servico.valorTotal,
            empresaId: user?.empresaId,
            servicoDescricao: servico.servicoDescricao,
          })
        )
      );

      return {
        status: "success",
        message: "Serviços associados com sucesso.",
        data: resultado,
      };
    } catch (error: any) {
      return {
        status: "error",
        message:
          error?.message ??
          "Ocorreu um erro ao associar os serviços.",
        data: error,
      };
    }
  };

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
            valorTotal: servico.promocao_ativo ? servico.valor_promocao : servico.valor,
            usuarioNome: profissional?.nome,
          } as IServicoItem,
        ],
      }));

      setServicoSelecionado((prev) =>
        prev?.id === servico.id ? null : servico
      );
    }

    function setProfissional(
      servicoId: any,
      profissionalId: number,
      profissionalNome: string
    ) {
      setForm((f) => ({
        ...f,
        servicos: f.servicos.map((i) =>
          i.servicoId === servicoId
            ? {
              ...i,
              usuarioId: profissionalId,
              usuarioNome: profissionalNome,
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
                  {s.descricao} · {formatarReais(s.promocao_ativo ? s.valor_promocao : s.valor)}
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
                key={item.servicoId}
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
                          item.servicoId,
                          p.id,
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
            Total: {formatarReais(total)}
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
                {returnStatus(s)}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    );
  }

  function AddServicoPanel({
    itensExistentes,
    onCancel,
  }: {
    itensExistentes: IServicoItem[];
    onCancel: () => void;
  }) {
    const [servico, setServico] = useState<IServico | null>(null);
    const [profissional, setProfissional] = useState<any | null>(null);

    const disponiveis = servicosData?.filter(
      (s) =>
        !itensExistentes.some((i) => i.servicoId === s.id) &&
        !novosServicos.some((i) => i.servicoId === s.id)
    );

    const handleAssociarProfissional = (p: any) => {
      if (!servico) return;

      const novoServico: IServicoItem = {
        servicoId: servico.id,
        servicoDescricao: servico.descricao,
        valorTotal: servico.promocao_ativo ? servico.valor_promocao : servico.valor,
        usuarioId: p.id,
        usuarioNome: p.nome,
        empresaId: servico.empresaId,
      };

      setNovosServicos((prev) => {
        const jaExiste = prev.some(
          (item) =>
            item.servicoId === novoServico.servicoId &&
            item.usuarioId === novoServico.usuarioId
        );

        if (jaExiste) return prev;

        return [...prev, novoServico];
      });

      setServico(null);
      setProfissional(null);
    };

    const handleSalvarEdicao = () => {
      Alert.alert(
        "Salvar edição",
        `Deseja salvar ${novosServicos.length} nova(s) associação(ões)?`,
        [
          {
            text: "Cancelar",
            style: "cancel",
          },
          {
            text: "Salvar",
            onPress: () => {
              handleAddServicos(novosServicos);
              setAddingServico(false);
            },
          },
        ]
      );
    };

    return (
      <View style={{ marginBottom: Spacing.sm }}>
        <Text style={form_s.label}>Serviço</Text>

        <View style={form_s.chipGroup}>
          {disponiveis?.map((s) => (
            <TouchableOpacity
              key={s.id}
              style={[
                form_s.chip,
                servico?.id === s.id && form_s.chipActive,
              ]}
              onPress={() => {
                setServico(s);
                setProfissional(null);
              }}
            >
              <Text
                style={[
                  form_s.chipText,
                  servico?.id === s.id && form_s.chipTextActive,
                ]}
              >
                {s.descricao} · {formatarReais(s.promocao_ativo ? s.valor_promocao : s.valor)}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {servico && (
          <>
            <View
              style={{
                backgroundColor: Colors.white,
                borderRadius: 12,
                padding: 12,
                marginTop: 12,
                marginBottom: 12,
              }}
            >
              <Text
                style={{
                  fontWeight: "600",
                  marginBottom: 4,
                }}
              >
                Serviço selecionado
              </Text>

              <Text>
                {servico.descricao} · {formatarReais(servico.promocao_ativo ? servico.valor_promocao : servico.valor)}
              </Text>
            </View>

            <Text style={form_s.label}>Profissional</Text>

            <View style={form_s.chipGroup}>
              {profissionais?.map((p) => (
                <TouchableOpacity
                  key={p.id}
                  style={form_s.chip}
                  onPress={() => {
                    setProfissional(p);
                    handleAssociarProfissional(p);
                  }}
                >
                  <Text style={form_s.chipText}>
                    {p.nome}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </>
        )}

        {novosServicos.length > 0 && (
          <>
            <Text
              style={[
                form_s.label,
                {
                  marginTop: Spacing.md,
                  marginBottom: 8,
                },
              ]}
            >
              Associações adicionadas ({novosServicos.length})
            </Text>

            <View style={{ gap: 8 }}>
              {novosServicos.map((item, index) => (
                <View
                  key={`${item.servicoId}-${item.usuarioId}-${index}`}
                  style={{
                    backgroundColor: Colors.white,
                    borderRadius: 12,
                    padding: 12,
                    flexDirection: "row",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <View style={{ flex: 1 }}>
                    <Text style={{ fontWeight: "600" }}>
                      {item.servicoDescricao}
                    </Text>

                    <Text>
                      Profissional: {item.usuarioNome}
                    </Text>

                    <Text>
                      {formatarReais(item.valorTotal)}
                    </Text>
                  </View>

                  <TouchableOpacity
                    onPress={() =>
                      setNovosServicos((prev) =>
                        prev.filter((_, i) => i !== index)
                      )
                    }
                  >
                    <Trash2
                      size={18}
                      color="#ff4d4f"
                    />
                  </TouchableOpacity>
                </View>
              ))}
            </View>
          </>
        )}

        <View
          style={{
            flexDirection: "row",
            gap: Spacing.sm,
            marginTop: Spacing.md,
          }}
        >
          <TouchableOpacity
            style={[
              styles.addServicoBtn,
              // { flex: 1 },
            ]}
            onPress={onCancel}
          >
            <Text style={styles.addServicoBtnText}>
              Cancelar
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.addServicoBtn,
              {
                // flex: 1,
                backgroundColor: Colors.gradientEnd,
                opacity: novosServicos.length === 0 ? 0.5 : 1,
              },
            ]}
            disabled={novosServicos.length === 0}
            onPress={handleSalvarEdicao}
          >
            <Text
              style={[
                styles.addServicoBtnText,
                { color: "#FFF" },
              ]}
            >
              Salvar edição
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  function StepDataHora({
    form,
    setForm,
  }: {
    form: IAtendimento;
    setForm: React.Dispatch<React.SetStateAction<IAtendimento>>;
  }) {
    const [showDatePicker, setShowDatePicker] = useState(false);
    const [showTimePicker, setShowTimePicker] = useState(false);

    const dataSelecionada = form.dataAgendamento
      ? new Date(form.dataAgendamento)
      : new Date();

    const formatarData = (data: Date) => {
      return data.toLocaleDateString("pt-BR");
    };

    const formatarHora = (data: Date) => {
      return data.toLocaleTimeString("pt-BR", {
        hour: "2-digit",
        minute: "2-digit",
      });
    };

    function toLocalDateTime(date: Date): string {
      const pad = (n: number) => String(n).padStart(2, "0");

      return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(
        date.getDate()
      )}T${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(
        date.getSeconds()
      )}`;
    }

    const onChangeDate = (
      event: DateTimePickerEvent,
      selectedDate?: Date
    ) => {
      setShowDatePicker(false);

      if (!selectedDate) return;

      const atual = form.dataAgendamento
        ? new Date(form.dataAgendamento)
        : new Date();

      atual.setFullYear(
        selectedDate.getFullYear(),
        selectedDate.getMonth(),
        selectedDate.getDate()
      );

      setForm((f) => ({
        ...f,
        dataAgendamento: toLocalDateTime(atual),
      }));
    };

    const onChangeTime = (
      event: DateTimePickerEvent,
      selectedDate?: Date
    ) => {
      setShowTimePicker(false);

      if (!selectedDate) return;

      const atual = form.dataAgendamento
        ? new Date(form.dataAgendamento)
        : new Date();

      atual.setHours(selectedDate.getHours());
      atual.setMinutes(selectedDate.getMinutes());

      console.log("ANTES", form.dataAgendamento);

      setForm((f) => {
        const novo = {
          ...f,
          dataAgendamento: toLocalDateTime(atual),
        };


        return novo;
      });
    };

    return (
      <View style={form_s.container}>
        <View style={form_s.iconHeader}>
          <Calendar size={28} color={Colors.gradientEnd} />
          <Text style={form_s.stepTitle}>Data & Horário</Text>
        </View>

        <Text style={form_s.label}>Data</Text>

        <TouchableOpacity
          style={form_s.inputRow}
          onPress={() => setShowDatePicker(true)}
        >
          <Calendar
            size={16}
            color={Colors.gradientEnd}
            style={form_s.inputIcon}
          />
          <Text style={form_s.inputWithIcon}>
            {formatarData(dataSelecionada)}
          </Text>
        </TouchableOpacity>

        <Text style={[form_s.label, { marginTop: 16 }]}>Horário</Text>

        <TouchableOpacity
          style={form_s.inputRow}
          onPress={() => setShowTimePicker(true)}
        >
          <Clock
            size={16}
            color={Colors.gradientEnd}
            style={form_s.inputIcon}
          />
          <Text style={form_s.inputWithIcon}>
            {formatarHora(dataSelecionada)}
          </Text>
        </TouchableOpacity>

        {showDatePicker && (
          <DateTimePicker
            value={dataSelecionada}
            mode="date"
            display={Platform.OS === "ios" ? "spinner" : "default"}
            onChange={onChangeDate}
          />
        )}

        {showTimePicker && (
          <DateTimePicker
            value={dataSelecionada}
            mode="time"
            is24Hour
            display={Platform.OS === "ios" ? "spinner" : "default"}
            onChange={onChangeTime}
          />
        )}
      </View>
    );
  }

  function StepConfirmacao({ form }: { form: IAtendimento }) {
    return (
      <View style={form_s.container}>
        <View style={form_s.iconHeader}>
          <Check size={28} color={Colors.accent1} />
          <Text style={form_s.stepTitle}>Confirmar Atendimento</Text>
        </View>
        <LinearGradient colors={[Colors.dark1, Colors.dark1]} style={conf.banner} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}>
          <Text style={conf.bannerName}>{form.cliente}</Text>
          <StatusBadge status={form.status} />
        </LinearGradient>
        <View style={conf.rows}>
          {form.servicos.map((item) => (
            <ConfRow
              key={item.servicoDescricao}
              icon={<Scissors size={15} color={Colors.gradientEnd} />}
              label={item.servicoDescricao}
              value={`${item.usuarioNome} · ${formatarReais(item.valorTotal)}`}
            />
          ))}
          {form.status === 'AGENDADO' && (
            <>
              <ConfRow icon={<Calendar size={15} color={Colors.accent1} />} label="Data de agendamento" value={formatarDataHora(form.dataAgendamento)} />
            </>
          )}
          <ConfRow icon={<DollarSign size={15} color={Colors.statusAndamento} />} label="Valor total" value={`${formatarReais(form.servicos.reduce((a, i) => a + i.valorTotal, 0))}`} highlight />
        </View>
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
          keyExtractor={(item) => item.cliente}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
              tintColor={Colors.statusAndamento}
              colors={[Colors.statusAgendado]}
            />
          }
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
            {selected.servicos.length && (
              <>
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
                        <TouchableOpacity onPress={() => {
                          handleRemoveServico(item)
                        }}
                          hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
                          <Trash2 size={14} color={Colors.dark2} />
                        </TouchableOpacity>
                      )}
                    </View>
                  ))}
                </View>
              </>
            )}
            <Row label="Valor total" value={formatarReais(selected.valorTotal)} />
            <Row label="Data de criação" value={formatarDataHora(selected?.dataCriacao) || "N/A"} />
            {selected.status === 'AGENDADO' && <Row label="Data de agendamento" value={formatarDataHora(selected.dataAgendamento) || "N/A"} />}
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
                handleSave()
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


