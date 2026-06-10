import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  Animated,
  TouchableOpacity,
} from 'react-native';

import {
  CheckCircle,
  AlertCircle,
  Info,
  Clock3,
  X,
} from 'lucide-react-native';
import { useDispatch } from 'react-redux';
import { setNotificator } from '@/redux/reducers/appReducer';

export interface NotificationBarProps {
  message: string;
  status: "success" | "error" | "warning" | "info";
  time?: number;
  visible: boolean;
}

export default function NotificationBar({
  status,
  message,
  time = 3000
}: NotificationBarProps) {
  const translateY = useRef(new Animated.Value(-120)).current;

  const dispatch = useDispatch()

  useEffect(() => {
    abrir();

    const timer = setTimeout(() => {
      fechar();
      dispatch(setNotificator({
        message: "",
        status: "success",
        time: 0,
        visible: false
      
      }))
    }, time || 2000);

    return () => clearTimeout(timer);
  }, []);

  const abrir = () => {
    Animated.timing(translateY, {
      toValue: 0,
      duration: 300,
      useNativeDriver: true,
    }).start();
  };

  const fechar = () => {
    Animated.timing(translateY, {
      toValue: -120,
      duration: 300,
      useNativeDriver: true,
    }).start(() => {
    });
  };

  const getStatusConfig = () => {
    switch (status) {
      case 'success':
        return {
          backgroundColor: '#16a34a',
          Icon: CheckCircle,
        };

      case 'error':
        return {
          backgroundColor: '#dc2626',
          Icon: AlertCircle,
        };

      case 'warning':
        return {
          backgroundColor: '#ca8a04',
          Icon: Clock3,
        };

      case 'info':
        return {
          backgroundColor: '#0481caff',
          Icon: Clock3,
        };


    }
  };

  const { backgroundColor, Icon } = getStatusConfig();

  return (
    <Animated.View
      style={{
        position: 'absolute',
        top: 50,
        alignSelf: 'center',
        zIndex: 999,
        width: '90%',
        transform: [{ translateY }],
      }}
    >
      <View
        style={{
          backgroundColor,
          borderRadius: 14,
          paddingVertical: 14,
          paddingHorizontal: 16,
          flexDirection: 'row',
          alignItems: 'center',
          elevation: 5,
        }}
      >
        <Icon color="#fff" size={22} />

        <Text
          style={{
            color: '#fff',
            fontSize: 15,
            fontWeight: '600',
            flex: 1,
            marginHorizontal: 12,
          }}
        >
          {message}
        </Text>

        <TouchableOpacity onPress={fechar}>
          <X color="#fff" size={20} />
        </TouchableOpacity>
      </View>
    </Animated.View>
  );
}