import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { LogOut } from 'lucide-react-native';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '../../redux/store';
import { setAuthenticated, setUser } from '../../redux/reducers/authReducer';
import { styles } from './Header.styles';
import { APP_NAME } from '../../core/config/appConfig';
import { useRouter } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { setNotificator } from '@/redux/reducers/appReducer';

export function Header() {
  const dispatch = useDispatch<AppDispatch>();
  const { user } = useSelector((state: RootState) => state.auth);
  const router = useRouter();

  const logout = async () => {
    dispatch(setUser({
      email: "",
      empresaId: 0,
      empresaName: '',
      name: "",
      perfil: "",
      logado: false
    }))
    dispatch(setAuthenticated(false));
    await AsyncStorage.removeItem("emailUser");
    await AsyncStorage.removeItem("passwordUser");
    dispatch(setNotificator({
      message: "Sessão encerrada",
      status: "info",
      time: 3000,
      visible: true
    }))

    router.replace("/(auth)")

  }

  return (
    <View style={styles.container}>
      <View>
        <Text style={styles.appName}>{user?.empresaName}</Text>
        <View style={{
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 8
        }}>
          <Text style={styles.userName}>{user?.name ?? ''}</Text>
          <Text style={styles.userPerfil}>{user?.perfil?.toLocaleLowerCase()}</Text>
        </View>

      </View>
      <TouchableOpacity onPress={() => {
        logout();
      }} style={styles.logoutBtn}>
        <LogOut size={20} color="#FAFAFA" />
      </TouchableOpacity>
    </View>
  );
}
