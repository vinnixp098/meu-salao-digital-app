import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  ScrollView,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Check, Calendar, Clock, DollarSign, Scissors, User } from 'lucide-react-native';
import { GradientButton } from '../../../components/Buttons/GradientButton';
import { StatusBadge } from '../../../components/Badges/StatusBadge';
import { Colors, Radius, Spacing } from '../../../core/config/appConfig';
import { AtendimentoStatus } from '../../../core/models/interfaces/IAtendimento';

type FormData = {
  cliente: string;
  profissional: string;
  servico: string;
  data: string;
  horario: string;
  valor: string;
  status: AtendimentoStatus;
};

const STATUS_OPTIONS: AtendimentoStatus[] = ['Em andamento', 'Agendado', 'Finalizado', 'Cancelado'];
const PROFISSIONAIS = ['Amanda Silva', 'Carla Souza', 'Bianca Torres'];
const SERVICOS = ['Corte + Escova', 'Coloração', 'Manicure + Pedicure', 'Hidratação', 'Progressiva', 'Sobrancelha + Cílios', 'Corte Feminino', 'Botox Capilar'];

const STEPS = ['Cliente', 'Serviço', 'Data & Hora', 'Confirmação'] as const;

function pad2(n: number) {
  return String(n).padStart(2, '0');
}

function getTodayDDMMYYYY(): string {
  const d = new Date();
  const day = pad2(d.getDate());
  const month = pad2(d.getMonth() + 1);
  const year = d.getFullYear();
  return `${day}/${month}/${year}`;
}

function getNowHHMM(): string {
  const d = new Date();
  return `${pad2(d.getHours())}:${pad2(d.getMinutes())}`;
}


export function NovoAtendimentoModal({
  step,
  form,
  saving,
  onChangeForm,
  onPrev,
  onNext,
  onClose,
  onConfirm,
}: {
  step: number;
  form: FormData;
  saving: boolean;
  onChangeForm: React.Dispatch<React.SetStateAction<FormData>>;
  onPrev: () => void;
  onNext: () => void;
  onClose: () => void;
  onConfirm: () => void;
}) {
  return (
    <View style={styles.container}>
      <StepIndicator current={step} />

      {step === 0 && (
        <StepCliente form={form} setForm={onChangeForm} />
      )}
      {step === 1 && (
        <StepServico form={form} setForm={onChangeForm} />
      )}
      {step === 2 && (
        <StepDataHora form={form} setForm={onChangeForm} />
      )}
      {step === 3 && <StepConfirmacao form={form} />} 


      {/* Footer */}
      <View style={styles.footer}>
        {step > 0 ? (
          <TouchableOpacity style={styles.backBtn} onPress={onPrev}>
            <Text style={styles.backBtnText}>Voltar</Text>
          </TouchableOpacity>
        ) : (
          <View style={styles.backBtnPlaceholder} />
        )}

        <View style={{ flex: 1 }} />

        {step < 3 ? (
          <GradientButton label="Próximo" onPress={onNext} style={styles.nextBtn} />
        ) : (
          <TouchableOpacity style={styles.confirmBtn} onPress={onConfirm} disabled={saving}>
            <LinearGradient colors={[Colors.accent1, '#5A8A6A']} style={styles.confirmGradient} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}>
              <View style={styles.confirmContent}>
                <Check size={18} color={Colors.white} />
                <Text style={styles.confirmText}>{saving ? 'Salvando...' : 'Confirmar'}</Text>
              </View>
            </LinearGradient>
          </TouchableOpacity>
        )}
      </View>

      {/* Backdrop close (opcional): header do modal já tem X. Mantido só pra evitar dead-ends no UX */}
      <TouchableOpacity onPress={onClose} style={styles.hiddenCloseHit} />
    </View>
  );
}

function StepIndicator({ current }: { current: number }) {
  return (
    <View style={si.container}>
      {STEPS.map((label, i) => (
        <React.Fragment key={label}>
          <View style={si.item}>
            <View style={[si.dot, i <= current && si.dotActive, i < current && si.dotDone]}>
              {i < current ? (
                <Check size={12} color={Colors.white} />
              ) : (
                <Text style={[si.dotText, i === current && si.dotTextActive]}>{i + 1}</Text>
              )}
            </View>
            <Text style={[si.label, i === current && si.labelActive]}>{label}</Text>
          </View>
          {i < STEPS.length - 1 && <View style={[si.line, i < current && si.lineDone]} />}
        </React.Fragment>
      ))}
    </View>
  );
}

function StepCliente({
  form,
  setForm,
}: {
  form: FormData;
  setForm: React.Dispatch<React.SetStateAction<FormData>>;
}) {
  return (
    <ScrollView style={fs.container} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
      <View style={fs.iconHeader}>
        <User size={28} color={Colors.gradientEnd} />
        <Text style={fs.stepTitle}>Dados do Cliente</Text>
      </View>
      <Field
        label="Nome do cliente"
        placeholder="Ex: Fernanda Costa"
        value={form.cliente}
        onChangeText={(v) => setForm((f) => ({ ...f, cliente: v }))}
      />
    </ScrollView>
  );
}

function StepServico({
  form,
  setForm,
}: {
  form: FormData;
  setForm: React.Dispatch<React.SetStateAction<FormData>>;
}) {
  return (
    <View style={fs.container}>
      <View style={fs.iconHeader}>
        <Scissors size={28} color={Colors.gradientEnd} />
        <Text style={fs.stepTitle}>Serviço & Profissional</Text>
      </View>

      <Text style={fs.label}>Profissional</Text>
      <View style={fs.chipGroup}>
        {PROFISSIONAIS.map((p) => (
          <TouchableOpacity
            key={p}
            style={[fs.chip, form.profissional === p && fs.chipActive]}
            onPress={() => setForm((f) => ({ ...f, profissional: p }))}
          >
            <Text style={[fs.chipText, form.profissional === p && fs.chipTextActive]}>{p}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={fs.label}>Serviço</Text>
      <View style={fs.chipGroup}>
        {SERVICOS.map((s) => (
          <TouchableOpacity
            key={s}
            style={[fs.chip, form.servico === s && fs.chipActive]}
            onPress={() => setForm((f) => ({ ...f, servico: s }))}
          >
            <Text style={[fs.chipText, form.servico === s && fs.chipTextActive]}>{s}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <Field
        label="Valor (R$)"
        placeholder="Ex: 150,00"
        value={form.valor}
        keyboardType="decimal-pad"
        onChangeText={(v) => setForm((f) => ({ ...f, valor: v }))}
      />
    </View>
  );
}

function DateInput({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  function handleChange(raw: string) {
    const digits = raw.replace(/\D/g, '').slice(0, 8);
    let masked = digits;
    if (digits.length > 4) masked = digits.slice(0, 2) + '/' + digits.slice(2, 4) + '/' + digits.slice(4);
    else if (digits.length > 2) masked = digits.slice(0, 2) + '/' + digits.slice(2);
    onChange(masked);
  }

  return (
    <View style={fs.fieldWrap}>
      <Text style={fs.label}>Data</Text>
      <View style={fs.inputRow}>
        <Calendar size={16} color={Colors.gradientEnd} style={fs.inputIcon} />
        <TextInput
          style={fs.inputWithIcon}
          placeholder="DD/MM/AAAA"
          placeholderTextColor="rgba(74,64,53,0.35)"
          value={value}
          onChangeText={handleChange}
          keyboardType="numeric"
          maxLength={10}
        />
      </View>
    </View>
  );
}

function TimeInput({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  function handleChange(raw: string) {
    const digits = raw.replace(/\D/g, '').slice(0, 4);
    let masked = digits;
    if (digits.length > 2) masked = digits.slice(0, 2) + ':' + digits.slice(2);
    onChange(masked);
  }

  return (
    <View style={fs.fieldWrap}>
      <Text style={fs.label}>Horário</Text>
      <View style={fs.inputRow}>
        <Clock size={16} color={Colors.gradientEnd} style={fs.inputIcon} />
        <TextInput
          style={fs.inputWithIcon}
          placeholder="HH:MM"
          placeholderTextColor="rgba(74,64,53,0.35)"
          value={value}
          onChangeText={handleChange}
          keyboardType="numeric"
          maxLength={5}
        />
      </View>
    </View>
  );
}

function StepDataHora({
  form,
  setForm,
}: {
  form: FormData;
  setForm: React.Dispatch<React.SetStateAction<FormData>>;
}) {
  return (
    <View style={fs.container}>
      <View style={fs.iconHeader}>
        <Calendar size={28} color={Colors.gradientEnd} />
        <Text style={fs.stepTitle}>Data & Horário</Text>
      </View>

      <DateInput value={form.data} onChange={(v) => setForm((f) => ({ ...f, data: v }))} />
      <TimeInput value={form.horario} onChange={(v) => setForm((f) => ({ ...f, horario: v }))} />

      <Text style={fs.label}>Status inicial</Text>
      <View style={fs.chipGroup}>
        {STATUS_OPTIONS.map((s) => (
          <TouchableOpacity
            key={s}
            style={[fs.chip, form.status === s && fs.chipActive]}
onPress={() => {
            setForm((f) => {
              const nextStatus = s;
              if (nextStatus === 'Em andamento') {
                return {
                  ...f,
                  status: nextStatus,
                  data: getTodayDDMMYYYY(),
                  horario: getNowHHMM(),
                };
              }
              return { ...f, status: nextStatus };
            });
          }}
          >
            <Text style={[fs.chipText, form.status === s && fs.chipTextActive]}>{s}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

function StepConfirmacao({ form }: { form: FormData }) {
  return (
    <View style={fs.container}>
      <View style={fs.iconHeader}>
        <Check size={28} color={Colors.accent1} />
        <Text style={fs.stepTitle}>Confirmar Agendamento</Text>
      </View>

      <LinearGradient
        colors={[Colors.gradientStart, Colors.gradientEnd]}
        style={conf.banner}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <Text style={conf.bannerName}>{form.cliente}</Text>
        <StatusBadge status={form.status} />
      </LinearGradient>

      <View style={conf.rows}>
        <ConfRow icon={<Scissors size={15} color={Colors.gradientEnd} />} label="Serviço" value={form.servico} />
        <ConfRow icon={<User size={15} color={Colors.accent1} />} label="Profissional" value={form.profissional} />
        <ConfRow icon={<Calendar size={15} color={Colors.accent2} />} label="Data" value={form.data} />
        <ConfRow icon={<Clock size={15} color={Colors.dark1} />} label="Horário" value={form.horario} />
        <ConfRow
          icon={<DollarSign size={15} color={Colors.statusAndamento} />}
          label="Valor"
          value={`R$ ${parseFloat(form.valor.replace(',', '.') || '0').toFixed(2)}`}
          highlight
        />
      </View>
    </View>
  );
}

function ConfRow({
  icon,
  label,
  value,
  highlight = false,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  highlight?: boolean;
}) {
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

function Field({
  label,
  placeholder,
  value,
  onChangeText,
  keyboardType,
}: {
  label: string;
  placeholder: string;
  value: string;
  onChangeText: (v: string) => void;
  keyboardType?: any;
}) {
  return (
    <View style={fs.fieldWrap}>
      <Text style={fs.label}>{label}</Text>
      <TextInput
        style={fs.input}
        placeholder={placeholder}
        placeholderTextColor="rgba(74,64,53,0.35)"
        value={value}
        onChangeText={onChangeText}
        keyboardType={keyboardType}
      />
    </View>
  );
}

const styles = {
  container: {
    flex: 1
  },
  footer: {
    marginTop: Spacing.md,
    paddingTop: Spacing.md,
    borderTopWidth: 1,
    borderTopColor: 'rgba(74,64,53,0.08)',
    flexDirection: 'row',
    alignItems: 'center',
  },
  backBtn: {
    paddingVertical: 8,
    paddingHorizontal: 4,
  },
  backBtnPlaceholder: {
    width: 1,
    height: 1,
  },
  backBtnText: {
    fontSize: 14,
    color: Colors.dark1,
    fontWeight: '600',
  },
  nextBtn: {
    minWidth: 120,
  },
  confirmBtn: {
    borderRadius: Radius.lg,
    overflow: 'hidden',
    minWidth: 140,
  },
  confirmGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing.md,
  },
  confirmContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  confirmText: {
    color: Colors.white,
    fontSize: 15,
    fontWeight: '700',
  },
  hiddenCloseHit: {
    height: 0,
    width: 0,
  },
} as const;

const si = {
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.lg,
  },
  item: {
    alignItems: 'center',
    gap: 4,
    marginRight: Spacing.sm,
  },
  dot: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: 'rgba(74,64,53,0.12)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  dotActive: {
    backgroundColor: Colors.gradientEnd,
  },
  dotDone: {
    backgroundColor: Colors.accent1,
  },
  dotText: {
    fontSize: 12,
    fontWeight: '700',
    color: Colors.dark2,
  },
  dotTextActive: {
    color: Colors.white,
  },
  label: {
    fontSize: 10,
    color: Colors.dark2,
    fontWeight: '500',
  },
  labelActive: {
    color: Colors.gradientEnd,
    fontWeight: '700',
  },
  line: {
    flex: 1,
    height: 2,
    backgroundColor: 'rgba(74,64,53,0.12)',
    marginBottom: 14,
  },
  lineDone: {
    backgroundColor: Colors.accent1,
  },
} as const;

const fs = {
  container: {
    marginBottom: Spacing.lg,
  },
  iconHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    marginBottom: Spacing.md,
  },
  stepTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.dark1,
  },
  fieldWrap: {
    marginBottom: Spacing.md,
  },
  label: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.dark2,
    marginBottom: 6,
  },
  input: {
    backgroundColor: Colors.background,
    borderRadius: Radius.md,
    paddingHorizontal: Spacing.md,
    paddingVertical: 11,
    fontSize: 14,
    color: Colors.dark1,
    borderWidth: 1,
    borderColor: 'rgba(74,64,53,0.18)',
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.background,
    borderRadius: Radius.md,
    borderWidth: 1,
    borderColor: 'rgba(74,64,53,0.18)',
    paddingHorizontal: Spacing.md,
  },
  inputIcon: {
    marginRight: Spacing.sm,
  },
  inputWithIcon: {
    flex: 1,
    paddingVertical: 11,
    fontSize: 14,
    color: Colors.dark1,
  },
  chipGroup: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
    marginBottom: Spacing.md,
  },
  chip: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: Radius.xl,
    borderWidth: 1,
    borderColor: 'rgba(74,64,53,0.2)',
    backgroundColor: Colors.white,
  },
  chipActive: {
    backgroundColor: Colors.dark1,
    borderColor: Colors.dark1,
  },
  chipText: {
    fontSize: 12,
    color: Colors.dark1,
    fontWeight: '600',
  },
  chipTextActive: {
    color: Colors.white,
  },
} as const;

const conf = {
  banner: {
    borderRadius: Radius.lg,
    padding: Spacing.md,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  bannerName: {
    color: Colors.white,
    fontSize: 16,
    fontWeight: '800',
    flex: 1,
  },
  rows: {
    backgroundColor: Colors.background,
    borderRadius: Radius.md,
    padding: Spacing.sm,
    gap: 2,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 9,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(74,64,53,0.08)',
    gap: Spacing.sm,
  },
  rowIcon: {
    width: 30,
    height: 30,
    borderRadius: 8,
    backgroundColor: Colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rowLabel: {
    fontSize: 11,
    color: Colors.dark2,
  },
  rowValue: {
    fontSize: 13,
    color: Colors.dark1,
    fontWeight: '600',
  },
  rowValueHL: {
    color: Colors.gradientEnd,
    fontSize: 15,
    fontWeight: '800',
  },
} as const;

