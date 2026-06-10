import { useEffect } from 'react';
import { useRouter } from 'expo-router';
import { useDispatch } from 'react-redux';
import { setLoading, setUser } from '@/redux/reducers/authReducer';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { loginService } from '@/core/services/user/loginService';

export function useAuthRedirect() {
  const router = useRouter();
  const dispatch = useDispatch();

  useEffect(() => {
    const checkCredencialsUser = async () => {
      dispatch(setLoading(true));

      try {
        const email = await AsyncStorage.getItem('emailUser');
        const password = await AsyncStorage.getItem('passwordUser');

        if (!email || !password) {
          router.replace('/(auth)');
          return;
        }

        const response = await loginService(email, password);

        if (!response?.logado) {
          router.replace('/(auth)');
          return;
        }

        dispatch(setUser({
          email: response.email,
          empresaId: response.empresaId,
          empresaName: response.empresaName,
          logado: response.logado,
          name: response.usuario,
          perfil: response.perfil,
        }));

        if (response.perfil == "ADMIN") {
          router.replace('/(app)/dashboard');
        } else {
          router.replace('/(app)/atendimento');
        }



      } catch (error) {
        router.replace('/(auth)');
      } finally {
        dispatch(setLoading(false));
      }
    };

    checkCredencialsUser();
  }, []);
}