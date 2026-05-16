import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { LogOut } from 'lucide-react-native';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '../../redux/store';
import { logoutThunk } from '../../redux/reducers/authReducer';
import { styles } from './Header.styles';
import { APP_NAME } from '../../core/config/appConfig';

export function Header() {
  const dispatch = useDispatch<AppDispatch>();
  const user = useSelector((state: RootState) => state.auth.user);

  return (
    <View style={styles.container}>
      <View>
        <Text style={styles.appName}>{APP_NAME}</Text>
        <Text style={styles.userName}>{user?.name ?? ''}</Text>
      </View>
      <TouchableOpacity onPress={() => dispatch(logoutThunk())} style={styles.logoutBtn}>
        <LogOut size={20} color="#FAFAFA" />
      </TouchableOpacity>
    </View>
  );
}
