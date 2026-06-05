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

export function Header() {
  const dispatch = useDispatch<AppDispatch>();
  const user = useSelector((state: RootState) => state.auth.user);
  const router = useRouter();

  const logout = async () => {
    dispatch(setUser({
      email: "",
      empresaId: 0,
      name: "",
      perfil: ""
    }))
    dispatch(setAuthenticated(false));
    await AsyncStorage.removeItem("emailUser");
    await AsyncStorage.removeItem("passwordUser");

    router.replace("/(auth)")

  }

  return (
    <View style={styles.container}>
      <View>
        <Text style={styles.appName}>{APP_NAME}</Text>
        <Text style={styles.userName}>{user?.name ?? ''}</Text>
      </View>
      <TouchableOpacity onPress={() => {
        logout();
      }} style={styles.logoutBtn}>
        <LogOut size={20} color="#FAFAFA" />
      </TouchableOpacity>
    </View>
  );
}
