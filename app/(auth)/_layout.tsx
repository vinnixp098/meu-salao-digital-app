import NotificationBar from '@/components/NotificationBarProps/NotificationBarProps';
import { RootState } from '@/redux/store';
import { Stack } from 'expo-router';
import { useSelector } from 'react-redux';

export default function AuthLayout() {
  const { notificator } = useSelector((state: RootState) => state.app);
  return (
    <>
      {notificator.visible && <NotificationBar
        status={notificator.status}
        message={notificator.message}
        time={notificator.time}
        visible={notificator.visible}
      />}
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="index" />
      </Stack>
    </>

  );
}
