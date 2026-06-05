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

export function LoginScreen() {
  const dispatch = useDispatch<AppDispatch>();
  const { loading } = useSelector((state: RootState) => state.auth);
  const router = useRouter();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  async function handleLogin() {
    if (!email || !password) {
      Alert.alert('Atenção', 'Preencha e-mail e senha.');
      return;
    }
    const response = await loginService(email, password);

    console.log("result: ", response)

    if (response.logado) {
      dispatch(setUser({
        email: response.email,
        empresaId: response.empresaId,
        name: response.usuario,
        perfil: response.perfil
      }));
      await AsyncStorage.setItem("emailUser", email);
      await AsyncStorage.setItem("passwordUser", password);
      dispatch(setAuthenticated(response.logado))
      dispatch(setLoading(false))
      router.replace("/(app)/dashboard");
    } else {
      Alert.alert('Erro', "Usuário ou senha incorretos");
      dispatch(clearError());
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
                <TextInput style={styles.input} value={password} onChangeText={setPassword} placeholder="••••••" placeholderTextColor="rgba(250,250,250,0.35)" secureTextEntry />
              </View>
              <GradientButton label="Entrar" onPress={handleLogin} loading={loading} style={styles.btn} />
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
