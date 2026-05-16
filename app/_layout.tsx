import React, { useEffect } from 'react';
import { View, StyleSheet } from 'react-native';
import { Stack } from 'expo-router';
import { Provider, useDispatch, useSelector } from 'react-redux';
import { store, AppDispatch, RootState } from '../src/redux/store';
import { restoreAuthThunk } from '../src/redux/reducers/authReducer';
import { useAuthRedirect } from '../src/routes/useAuthRedirect';
import { Loading } from '../src/components/Loading/Loading';

function RootNavigator() {
  const dispatch = useDispatch<AppDispatch>();
  const { loading } = useSelector((state: RootState) => state.auth);

  useAuthRedirect();

  useEffect(() => {
    dispatch(restoreAuthThunk());
  }, []);

  return (
    <View style={styles.flex}>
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
