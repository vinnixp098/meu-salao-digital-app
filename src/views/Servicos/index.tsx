import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  Modal,
  TextInput,
  Alert,
  Switch,
  ScrollView,
  RefreshControl,
} from 'react-native';
import {
  Plus,
  Scissors,
  Trash2,
  Pencil,
  X,
  StepBack,
  ArrowLeft,
} from 'lucide-react-native';

import { Header } from '../../components/Header/Header';
import { Colors } from '../../core/config/appConfig';
import { styles } from './styles';
import { useRouter } from 'expo-router';
import { RootState } from '@/redux/store';
import { useDispatch, useSelector } from 'react-redux';
import { buscarServicosService } from '@/core/services/atendimento/buscarServicosService';
import { setNotificator } from '@/redux/reducers/appReducer';
import { cadastrarServicoService } from '@/core/services/servicos/cadastrarServicoService';
import { IServico } from '@/core/models/interfaces/IAtendimento';
import { deletarServicoService } from '@/core/services/servicos/deletarServicoService';
import { formatarReais } from '@/utils/formateReal';
import { editarServicoService } from '@/core/services/servicos/editarServicoService';

export function ServicosScreen() {
  const [modalVisible, setModalVisible] = useState(false);
  const [editando, setEditando] = useState<IServico | null>(null);
  const [refreshing, setRefreshing] = useState(false);

  const { user } = useSelector(
    (state: RootState) => state.auth
  );

  const router = useRouter();
  const dispatch = useDispatch();

  const [servicos, setServicos] = useState<IServico[]>([]);

  const [form, setForm] = useState<IServico>({
    descricao: '',
    valor: 0,
    valor_promocao: 0,
    promocao_ativo: false,
    ativo: true,
  });

  useEffect(() => {
    handleBuscarServicos()
  }, [refreshing])

  const handleBuscarServicos = async () => {

    const response = await buscarServicosService(user?.empresaId);

    if (response.status == "error") {
      dispatch(setNotificator({
        status: "error",
        message: response.message,
        time: 3000,
        visible: true,
      }));
    } else {
      setServicos(response.data)
    }

  }

  const handleCadastrarServico = async () => {

    const response = await cadastrarServicoService(form, user?.empresaId);

    if (response.status == "error") {
      dispatch(setNotificator({
        status: "error",
        message: response.message,
        time: 3000,
        visible: true,
      }));
    } else {
      dispatch(setNotificator({
        status: "success",
        message: response.message,
        time: 3000,
        visible: true,
      }));
      handleBuscarServicos();
      setModalVisible(false);
    }

  }

  const handleEditarServico = async () => {

    const response = await editarServicoService(form, user?.empresaId);

    if (response.status == "error") {
      dispatch(setNotificator({
        status: "error",
        message: response.message,
        time: 3000,
        visible: true,
      }));
    } else {
      dispatch(setNotificator({
        status: "success",
        message: response.message,
        time: 3000,
        visible: true,
      }));
      handleBuscarServicos();
      setModalVisible(false);
    }

  }

  const handleDeletarServico = async (id: any) => {

    const response = await deletarServicoService(id);

    if (response.status == "error") {
      dispatch(setNotificator({
        status: "error",
        message: response.message,
        time: 3000,
        visible: true,
      }));
    } else {
      dispatch(setNotificator({
        status: "success",
        message: response.message,
        time: 3000,
        visible: true,
      }));
      handleBuscarServicos();
      setModalVisible(false);
    }
  }

  const abrirNovoServico = () => {
    setEditando(null);

    setForm({
      descricao: '',
      valor: 0,
      valor_promocao: 0,
      promocao_ativo: false,
      ativo: true,
    });

    setModalVisible(true);
  };

  const abrirEdicao = (servico: IServico) => {
    setEditando(servico);

    console.log("servico: ", servico)

    setForm({
      id: servico.id,
      descricao: servico.descricao,
      valor: servico.valor,
      valor_promocao: servico.valor_promocao,
      promocao_ativo: servico.promocao_ativo,
      ativo: servico.ativo,
    });

    setModalVisible(true);
  };

  const salvarServico = () => {
    if (!form.valor) {
      Alert.alert('Atenção', 'Informe o valor');
      return;
    }

    if (editando) {
      handleEditarServico();
    } else {
      handleCadastrarServico()
    }

    setModalVisible(false);
  };

  const excluirServico = () => {
    if (!editando) return;

    Alert.alert(
      'Excluir serviço',
      'Deseja realmente excluir?',
      [
        {
          text: 'Cancelar',
          style: 'cancel',
        },
        {
          text: 'Excluir',
          style: 'destructive',
          onPress: () => {
            handleDeletarServico(editando?.id);
            setServicos((prev) =>
              prev.filter((s) => s.id !== editando.id)
            );

            setModalVisible(false);
          },
        },
      ]
    );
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

      <View style={styles.content}>
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 16,
          }}
        >


          <Text style={styles.sectionTitle}>
            Gestão de Serviços
          </Text>

          <TouchableOpacity
            onPress={() => router.back()}
            style={{
              width: 40,
              height: 40,
              borderRadius: 20,
              backgroundColor: Colors.white,
              alignItems: 'center',
              justifyContent: 'center',
              elevation: 2,
            }}
          >
            <ArrowLeft
              size={20}
              color={Colors.gradientStart}
            />
          </TouchableOpacity>
          <View style={{ width: 60 }} />
        </View>


        <FlatList
          data={servicos}
          keyExtractor={(item) => String(item.id)}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
              tintColor={Colors.statusAndamento}
              colors={[Colors.statusAgendado]}
            />
          }
          renderItem={({ item }) => (
            <TouchableOpacity
              
              style={styles.card}
              onPress={() => abrirEdicao(item)}
            >
              <View style={styles.cardIcon}>
                <Scissors
                  size={22}
                  color={Colors.gradientStart}
                />
              </View>

              <View style={{ flex: 1 }}>
                <Text style={styles.cardTitle}>
                  {item.descricao} {item.ativo ? "" : "(Inativo)"}
                </Text>

                <Text style={styles.cardSubtitle}>
                  Valor: {formatarReais(item.valor)}
                </Text>

                {item.promocao_ativo && (
                  <Text style={styles.promocao}>
                    Promoção: {formatarReais(item.valor_promocao)}
                  </Text>
                )}
              </View>

              <Pencil
                size={18}
                color={Colors.dark1}
              />
            </TouchableOpacity>
          )}
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Scissors
                size={48}
                color={Colors.gradientStart}
              />

              <Text style={styles.emptyTitle}>
                Nenhum serviço cadastrado
              </Text>

              <Text style={styles.emptyText}>
                Clique no botão + para cadastrar seu primeiro serviço.
              </Text>
            </View>
          }
        />

        <TouchableOpacity
          style={styles.fab}
          onPress={abrirNovoServico}
        >
          <Plus size={24} color={Colors.white} />
        </TouchableOpacity>
      </View>

      <Modal
        visible={modalVisible}
        transparent
        animationType="slide"
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modal}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>
                {editando
                  ? 'Editar Serviço'
                  : 'Novo Serviço'}
              </Text>

              <TouchableOpacity
                onPress={() => setModalVisible(false)}
              >
                <X
                  size={22}
                  color={Colors.dark1}
                />
              </TouchableOpacity>
            </View>

            <ScrollView showsVerticalScrollIndicator={false}>

              <Text style={styles.fieldLabel}>
                Nome do Serviço
              </Text>

              <TextInput
                style={[
                  styles.input,
                  { backgroundColor: editando ? Colors.background : "" }
                ]}
                value={form.descricao}
                editable={!editando}
                onChangeText={(v) =>
                  setForm({
                    ...form,
                    descricao: v,
                  })
                }
                placeholder="Ex: Corte de Cabelo Médio"
              />



              <Text style={styles.fieldLabel}>
                Valor
              </Text>

              <TextInput
                keyboardType="numeric"
                style={styles.input}
                value={editando ? form.valor.toString() : form.valor.toString()}
                onChangeText={(v) =>
                  setForm({
                    ...form,
                    valor: Number(v),
                  })
                }
                placeholder="0,00"
              />

              <View style={styles.switchRow}>
                <Text style={styles.switchLabel}>
                  Serviço ativo
                </Text>

                <Switch
                  value={form.ativo}
                  onValueChange={(v) =>
                    setForm({
                      ...form,
                      ativo: v,
                    })
                  }
                />
              </View>

              <View style={styles.switchRow}>
                <Text style={styles.switchLabel}>
                  Promoção ativa
                </Text>

                <Switch
                  value={form.promocao_ativo}
                  onValueChange={(v) =>
                    setForm({
                      ...form,
                      promocao_ativo: v,
                    })
                  }
                />
              </View>

              {form.promocao_ativo && (
                <>
                  <Text style={styles.fieldLabel}>
                    Valor Promocional
                  </Text>

                  <TextInput
                    keyboardType="numeric"
                    style={styles.input}
                    value={form.valor_promocao.toString()}
                    onChangeText={(v) =>
                      setForm({
                        ...form,
                        valor_promocao: Number(v),
                      })
                    }
                    placeholder="0,00"
                  />
                </>
              )}

              <TouchableOpacity
                style={[
                  styles.saveButton,
                  {
                    backgroundColor: "green",
                  },
                ]}
                onPress={salvarServico}
              >
                <Text style={styles.saveText}>
                  {editando ? "Salvar Edição" : "Salvar Serviço"}
                </Text>
              </TouchableOpacity>

              {editando && (
                <TouchableOpacity
                  style={styles.deleteButton}
                  onPress={excluirServico}
                >
                  <Trash2
                    size={18}
                    color={Colors.white}
                  />

                  <Text style={styles.deleteText}>
                    Excluir Serviço
                  </Text>
                </TouchableOpacity>
              )}
            </ScrollView>
          </View>
        </View>
      </Modal>
    </View>
  );
}