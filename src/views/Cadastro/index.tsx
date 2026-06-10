import React, { useState } from 'react';
import { View, Text, TextInput, KeyboardAvoidingView, Platform, TouchableWithoutFeedback, Keyboard, Image, Modal, TouchableOpacity, ScrollView, Pressable, ToastAndroid } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '../../redux/store';
import { setUserPreRegistro, resetUserPreRegistro, } from '../../redux/reducers/authReducer';
import { GradientButton } from '../../components/Buttons/GradientButton';
import { Colors } from '../../core/config/appConfig';
import { Scissors, ShieldCheck, X } from 'lucide-react-native';
import { styles } from './styles';
import { useRouter } from 'expo-router';
import { checkPreRegisterEmailService } from '@/core/services/user/checkPreRegisterEmailService';
import { sendCodeValidationService } from '@/core/services/user/sendCodeValidationService';
import NotificationBar, { NotificationBarProps } from '@/components/NotificationBarProps/NotificationBarProps';
import { checkCodeValidationservice } from '@/core/services/user/checkCodeValidationservice';
import { savePasswordService } from '@/core/services/user/savePasswordService';
import { Eye, EyeOff } from 'lucide-react-native';
import { ActivityIndicator } from "react-native";
import { setNotificator } from '@/redux/reducers/appReducer';
import { checkEmailService } from '@/core/services/user/checkEmailService';

export function CadastroScreen() {
  const dispatch = useDispatch<AppDispatch>();
  const dispatcher = useDispatch();
  const { loading, userPreRegistro } = useSelector((state: RootState) => state.auth);
  const [step, setStep] = useState(1);
  const [modalInformativo, setModalInformativo] = useState(false);
  const router = useRouter();
  const [chamaStatus, setChamaStatus] = useState(false);
  const [statusBar, setStatusBar] = useState<NotificationBarProps>({
    message: "",
    status: "success",
    visible: false
  });
  const [loadingAction, setLoadingAction] = useState(false);

  const [email, setEmail] = useState('');
  const [code, setCode] = useState('');
  const [password, setPassword] = useState('');
  const [repeatPassword, setRepeatPassword] = useState('');
  const [showPasswords, setShowPasswords] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  async function handleCheckEmail() {
    if (!email) {
      dispatch(setNotificator({
        message: "Preencha o campo de e-mail corretamente.",
        status: "info",
        time: 3000,
        visible: true

      }))
      return;
    }
    const result = await checkPreRegisterEmailService(email);

    const response = await checkEmailService(email);

    if (response.status == "success") {
      dispatch(setNotificator({
        message: "Email já cadastrado. Utilize outro email.",
        status: "info",
        time: 3000,
        visible: true
      }))
      return
    }

    if (result.status == "success" && response.status == "error") {
      dispatch(setUserPreRegistro(result.data));
      setModalInformativo(true);
    } else {
      dispatch(setNotificator({
        message: result.message || "Erro ao verificar e-mail.",
        status: "warning",
        time: 3000,
        visible: true
      }))
    }
  }

  async function handleSendCodeValidation(emailValidation: any) {
    try {
      setLoadingAction(true);
      setChamaStatus(false);

      const result = await sendCodeValidationService(emailValidation);

      if (result) {
        setStatusBar({
          message: "Código enviado com sucesso!",
          status: "success",
          visible: true
        });

        setModalInformativo(false);
        setStep(2);
        setChamaStatus(true);
      }
    } finally {
      setLoadingAction(false);
    }
  }

  async function handleCheckCodeValidation() {
    if (!code?.trim()) {
      dispatch(setNotificator({
        message: "Preencha o campo de código de verificação corretamente.",
        status: "info",
        time: 3000,
        visible: true

      }))
      return;
    }

    try {
      setLoadingAction(true);
      setChamaStatus(false);

      const result = await checkCodeValidationservice(
        userPreRegistro?.email,
        code
      );

      if (result === 200) {
        setStatusBar({
          message: "Código validado com sucesso!",
          status: "success",
          visible: true
        });

        setStep(3);
        setChamaStatus(true);
      }
    } finally {
      setLoadingAction(false);
    }
  }

  async function handleSavePassword() {
    setChamaStatus(false);

    if (!password || !repeatPassword) {
      dispatch(setNotificator({
        message: "Preencha todos os campos corretamente.",
        status: "info",
        time: 3000,
        visible: true

      }))
      return;
    }

    if (password.length < 6) {
      dispatch(setNotificator({
        message: "A senha deve ter no mínimo 6 caracteres.",
        status: "info",
        time: 3000,
        visible: true

      }))
      return;
    }

    if (password !== repeatPassword) {
      dispatch(setNotificator({
        message: "As senhas não coincidem.",
        status: "info",
        time: 3000,
        visible: true

      }))
      return;
    }

    const result = await savePasswordService(userPreRegistro, password);

    if (result == 200) {
      setStatusBar({
        message: "Senha cadastrada com sucesso!",
        status: "success",
        visible: true
      });

      router.replace("/(auth)");

      reset();
      setChamaStatus(true);
    }
  }

  const reset = () => {
    setStep(1);
    dispatch(resetUserPreRegistro());
    setEmail('');
    setCode('');
    setPassword('');
    setRepeatPassword('');
    setModalInformativo(false);
    setChamaStatus(false);
    setStatusBar({
      message: "",
      status: "success",
      visible: false
    });
  }





  const onClose = () => {
    setModalInformativo(false);
  };



  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <LinearGradient colors={['#3D3535', Colors.dark1, '#6B5B4E']} style={styles.bg} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}>
        <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.flex}>
          <View style={styles.center}>
            <View style={styles.logoWrap}>
              <Image
                source={require('../../../assets/image.png')}
                style={styles.logo}
              />
              {/* <Text style={styles.appName}>Lumien App</Text> */}
              <Text style={styles.subtitle}>Gestão profissional do seu salão</Text>
            </View>

            <Modal
              visible={loadingAction}
              transparent
              animationType="fade"
            >
              <View
                style={{
                  flex: 1,
                  justifyContent: "center",
                  alignItems: "center",
                  backgroundColor: "rgba(0,0,0,0.55)",
                }}
              >
                <View
                  style={{
                    backgroundColor: Colors.dark1,
                    padding: 24,
                    borderRadius: 16,
                    alignItems: "center",
                    minWidth: 180,
                  }}
                >
                  <ActivityIndicator
                    size="large"
                    color={Colors.accent1}
                  />

                  <Text
                    style={{
                      color: "#FFF",
                      marginTop: 16,
                      fontSize: 14,
                      fontWeight: "600",
                    }}
                  >
                    Aguarde...
                  </Text>

                  <Text
                    style={{
                      color: "rgba(255,255,255,0.7)",
                      marginTop: 6,
                      fontSize: 12,
                      textAlign: "center",
                    }}
                  >
                    Processando solicitação
                  </Text>
                </View>
              </View>
            </Modal>
            <Modal
              visible={modalInformativo}
              transparent
              animationType="fade"
              onRequestClose={onClose}
              statusBarTranslucent
            >
              <View style={styles.overlay}>
                <Pressable style={styles.backdrop} onPress={onClose} />

                <KeyboardAvoidingView
                  behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                  style={styles.kavoid}
                >
                  <View style={styles.sheet}>

                    {/* HEADER */}
                    <View style={styles.header}>
                      <View style={styles.iconWrapper}>
                        <ShieldCheck size={54} color={Colors.accent1} />
                      </View>
                      <Text style={styles.title}>
                        Dados encontrados
                      </Text>

                    </View>


                    {/* BODY */}
                    <View>
                      <Text style={styles.description}>
                        Encontramos um cadastro vinculado aos dados informados. Crie uma senha e tenha acesso ao aplicativo.
                      </Text>

                      <Text style={styles.description}>
                        Para criar uma senha, você precisa solicitar um código de verificação.
                      </Text>

                      <View style={styles.emailBox}>
                        <Text style={styles.emailLabel}>
                          Enviaremos o código para
                        </Text>

                        <Text style={styles.email}>
                          {userPreRegistro?.email}
                        </Text>
                      </View>

                      {/* <Text style={styles.helper}>
                        Solicite o 
                      </Text> */}
                    </View>

                    {/* FOOTER */}
                    <View style={styles.footer}>
                      <TouchableOpacity
                        style={styles.submitBtn}
                        activeOpacity={0.85}
                        onPress={() => {
                          handleSendCodeValidation(userPreRegistro?.email)
                        }}
                      >
                        <Text style={styles.submitText}>
                          Enviar código
                        </Text>
                      </TouchableOpacity>

                      <TouchableOpacity
                        style={styles.cancelBtn}
                        activeOpacity={0.85}
                        onPress={() => {
                          onClose()
                        }}
                      >
                        <Text style={styles.submitText}>
                          Fechar
                        </Text>
                      </TouchableOpacity>
                    </View>

                  </View>
                </KeyboardAvoidingView>
              </View>
            </Modal>
            {chamaStatus && <NotificationBar
              status={statusBar.status}
              message={statusBar.message}
              visible={statusBar.visible}
            />}

            {step === 1 && (

              <BlurView intensity={20} tint="dark" style={styles.card}>
                <Text style={styles.cardTitle}>Verificação de email</Text>
                <Text style={styles.label} >Preencha o campo abaixo com o seu email</Text>
                <View style={styles.inputWrap}>
                  <Text style={styles.label}>E-mail</Text>
                  <TextInput style={styles.input} value={email} onChangeText={setEmail} placeholder="exemplo@gmail.com.br" placeholderTextColor="rgba(250,250,250,0.35)" keyboardType="email-address" autoCapitalize="none" />
                </View>
                {/* <View style={styles.inputWrap}>
                <Text style={styles.label}>Senha</Text>
                <TextInput style={styles.input} value={password} onChangeText={setPassword} placeholder="••••••" placeholderTextColor="rgba(250,250,250,0.35)" secureTextEntry />
              </View> */}
                <GradientButton label="Verificar" onPress={handleCheckEmail} loading={loading} style={styles.btn} />
                <Text onPress={() => {
                  router.replace("/(auth)")
                }} style={styles.hint}>Voltar</Text>
              </BlurView>

            )}

            {step === 2 && (

              <BlurView intensity={20} tint="dark" style={styles.card}>
                <Text style={styles.cardTitle}>Validação de Código</Text>
                <Text style={styles.label} >Preencha o campo abaixo com o código que enviamos para o seu email</Text>
                <View style={styles.inputWrap}>
                  <Text style={styles.label}>Código</Text>
                  <TextInput style={styles.input} value={code} onChangeText={setCode} placeholder="12345" placeholderTextColor="rgba(250,250,250,0.35)" keyboardType="number-pad" autoCapitalize="none" />
                </View>
                {/* <View style={styles.inputWrap}>
                <Text style={styles.label}>Senha</Text>
                <TextInput style={styles.input} value={password} onChangeText={setPassword} placeholder="••••••" placeholderTextColor="rgba(250,250,250,0.35)" secureTextEntry />
              </View> */}
                <GradientButton label="Validar" onPress={handleCheckCodeValidation} loading={loading} style={styles.btn} />
                <Text onPress={() => {
                  setStep(1)
                  dispatch(resetUserPreRegistro());
                }} style={styles.hint}>Voltar</Text>
              </BlurView>

            )}

            {step === 3 && (

              <BlurView intensity={20} tint="dark" style={styles.card}>
                <Text style={styles.cardTitle}>Criação de senha</Text>
                {/* <Text style={styles.label} >Preencha o campo abaixo com o código que enviamos para o seu email</Text> */}
                <View style={styles.inputWrap}>
                  <Text style={styles.label}>Senha</Text>

                  <View style={styles.passwordContainer}>
                    <TextInput
                      style={styles.passwordInput}
                      value={password}
                      onChangeText={setPassword}
                      placeholder="Digite sua senha"
                      placeholderTextColor="rgba(250,250,250,0.35)"
                      secureTextEntry={!showPassword}
                    />

                    <TouchableWithoutFeedback
                      onPress={() => setShowPassword(!showPassword)}
                    >
                      <View style={styles.eyeButton}>
                        {showPassword ? (
                          <EyeOff size={20} color="rgba(255,255,255,0.7)" />
                        ) : (
                          <Eye size={20} color="rgba(255,255,255,0.7)" />
                        )}
                      </View>
                    </TouchableWithoutFeedback>
                  </View>
                </View>
                <View style={styles.inputWrap}>
                  <Text style={styles.label}>Repita a senha</Text>

                  <View style={styles.passwordContainer}>
                    <TextInput
                      style={styles.passwordInput}
                      value={repeatPassword}
                      onChangeText={setRepeatPassword}
                      placeholder="Repita sua senha"
                      placeholderTextColor="rgba(250,250,250,0.35)"
                      secureTextEntry={!showPassword}
                    />

                    <TouchableWithoutFeedback
                      onPress={() => setShowPassword(!showPassword)}
                    >
                      <View style={styles.eyeButton}>
                        {showPassword ? (
                          <EyeOff size={20} color="rgba(255,255,255,0.7)" />
                        ) : (
                          <Eye size={20} color="rgba(255,255,255,0.7)" />
                        )}
                      </View>
                    </TouchableWithoutFeedback>
                  </View>
                </View>
                <GradientButton label="Salvar" onPress={handleSavePassword} loading={loading} style={styles.btn} />
                <Text onPress={() => {
                  setStep(1)
                  dispatch(resetUserPreRegistro());
                }} style={styles.hint}>Voltar</Text>
              </BlurView>

            )}

          </View>
        </KeyboardAvoidingView>
      </LinearGradient>
    </TouchableWithoutFeedback>
  );
}
