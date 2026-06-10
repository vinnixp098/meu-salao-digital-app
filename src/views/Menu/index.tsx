import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
} from 'react-native';
import {
  User,
  Lock,
  Scissors,
  ChevronRight,
} from 'lucide-react-native';
import { useSelector } from 'react-redux';
import { RootState } from '../../redux/store';
import { Header } from '../../components/Header/Header';
import { useRouter } from 'expo-router';
import { styles } from './styles';
import { Colors } from '../../core/config/appConfig';

export function MenuScreen() {
  const router = useRouter();

  const { user } = useSelector((state: RootState) => state.auth);

  const isAdmin = (user?.perfil ?? '').trim().toLowerCase() === 'admin';

  return (
    <View style={styles.screen}>
      <Header />

      <View style={styles.content}>
        {/* <View style={styles.userCard}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>
              {user?.name?.charAt(0)?.toUpperCase() || "U"}
            </Text>
          </View>

          <View style={styles.userInfo}>
            <Text style={styles.userName}>
              {user?.name}
            </Text>

            <Text style={styles.userEmail}>
              {user?.email}
            </Text>

            <Text style={styles.userCompany}>
              {user?.empresaName}
            </Text>

            <Text style={styles.userPerfil}>
              {user?.perfil}
            </Text>
          </View>
        </View> */}

        <Text style={styles.sectionTitle}>
          Configurações
        </Text>

        <TouchableOpacity
          style={styles.menuItem}
          onPress={() => router.push('/(auth)/alterar_senha')}
        >
          <View style={styles.menuLeft}>
            <Lock
              size={20}
              color={Colors.gradientStart}
            />

            <Text style={styles.menuText}>
              Redefinir senha
            </Text>
          </View>

          <ChevronRight
            size={18}
            color={Colors.dark1}
          />
        </TouchableOpacity>

        {isAdmin && <TouchableOpacity
          style={styles.menuItem}
          onPress={() => router.push('/(auth)/servicos')}
        >
          <View style={styles.menuLeft}>
            <Scissors
              size={20}
              color={Colors.gradientStart}
            />

            <Text style={styles.menuText}>
              Gestão de Serviços
            </Text>
          </View>

          <ChevronRight
            size={18}
            color={Colors.dark1}
          />
        </TouchableOpacity>}
      </View>
    </View>
  );
}