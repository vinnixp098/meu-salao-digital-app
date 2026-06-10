import React, { useEffect, useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { Stack } from 'expo-router';
import { Provider, useDispatch, useSelector } from 'react-redux';
import { store, AppDispatch, RootState } from '../src/redux/store';
import { useAuthRedirect } from '../src/routes/useAuthRedirect';
import { Loading } from '../src/components/Loading/Loading';
import { setLoading } from '@/redux/reducers/authReducer';
import NotificationBar from '@/components/NotificationBarProps/NotificationBarProps';

function RootNavigator() {
  const { loading } = useSelector((state: RootState) => state.auth);
  const { notificator } = useSelector((state: RootState) => state.app);

  useAuthRedirect();

  return (
    <View style={styles.flex}>
      {notificator.visible && <NotificationBar
        status={notificator.status}
        message={notificator.message}
        time={notificator.time}
        visible={notificator.visible}
      />}
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="index" />
        <Stack.Screen name="(auth)" />
        <Stack.Screen name="(app)" />
        <Stack.Screen name="+not-found" />
      </Stack>
      {loading && (
        <View style={styles.overlay}>
          <Loading message="Iniciando..." />
        </View>
      )}
    </View>
  );
}

export default function RootLayout() {
  return (
    <Provider store={store}>
      <RootNavigator />
    </Provider>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 999,
  },
});
