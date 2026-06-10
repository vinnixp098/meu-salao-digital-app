import React, { useState } from 'react';
import { View, Text, TextInput, KeyboardAvoidingView, Platform, TouchableWithoutFeedback, Keyboard, Alert, Image } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '../../redux/store';
import { clearError, setAuthenticated, setLoading, setUser } from '../../redux/reducers/authReducer';
import { GradientButton } from '../../components/Buttons/GradientButton';
import { Colors } from '../../core/config/appConfig';
import { Scissors } from 'lucide-react-native';
import { styles } from './styles';
import { useRouter } from 'expo-router';
import { loginService } from '@/core/services/user/loginService';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Eye, EyeOff } from "lucide-react-native";
import { setNotificator } from '@/redux/reducers/appReducer';

export function LoginScreen() {
  const dispatch = useDispatch<AppDispatch>();
  const { loading } = useSelector((state: RootState) => state.auth);
  const [showPassword, setShowPassword] = useState(false);

  const router = useRouter();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  async function handleLogin() {
    if (!email || !password) {
      dispatch(setNotificator({
        message: "Preencha todos os campos corretamente.",
        status: "info",
        time: 3000,
        visible: true
      }))
      return;
    }
    const response = await loginService(email, password);

    console.log("result: ", response)

    if (!response.logado) {
      dispatch(setNotificator({
        message: response?.mensagem || "Usuário ou senha inválidos.",
        status: "error",
        time: 3000,
        visible: true
      }))
      dispatch(clearError());
    } else {
      dispatch(setUser({
        logado: response.logado,
        email: response.email,
        empresaId: response.empresaId,
        name: response.usuario,
        perfil: response.perfil,
        empresaName: response.empresaName
      }));
      await AsyncStorage.setItem("emailUser", email);
      await AsyncStorage.setItem("passwordUser", password);
      dispatch(setAuthenticated(response.logado))
      dispatch(setLoading(false))
      if (response.perfil == "ADMIN") {
        router.replace("/(app)/dashboard");
      } else {
        router.replace("/(app)/atendimento");
      }


    }
  }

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
            <BlurView intensity={20} tint="dark" style={styles.card}>
              <Text style={styles.cardTitle}>Entrar</Text>
              <View style={styles.inputWrap}>
                <Text style={styles.label}>E-mail</Text>
                <TextInput style={styles.input} value={email} onChangeText={setEmail} placeholder="admin@beauty.com" placeholderTextColor="rgba(250,250,250,0.35)" keyboardType="email-address" autoCapitalize="none" />
              </View>
              <View style={styles.inputWrap}>
                <Text style={styles.label}>Senha</Text>

                <View style={styles.passwordContainer}>
                  <TextInput
                    style={styles.passwordInput}
                    value={password}
                    onChangeText={setPassword}
                    placeholder="••••••"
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
              <GradientButton label="Entrar" onPress={handleLogin} loading={loading} style={styles.btn} />
              <Text onPress={() => {
                router.push("/(auth)/alterar_senha")
              }} style={styles.hint}>Esqueceu a senha?</Text>

              <Text onPress={() => {
                router.push("/(auth)/cadastro")
              }} style={styles.hint}>Cadastre-se</Text>
            </BlurView>
          </View>
        </KeyboardAvoidingView>
      </LinearGradient>
    </TouchableWithoutFeedback>
  );
}
