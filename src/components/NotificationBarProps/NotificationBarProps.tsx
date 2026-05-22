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
import { StatusType } from '@/core/services/user/checkEmailService';

export interface NotificationBarProps {
  status: StatusType;
  message: string;
  time?: number;
  setAtivar: (value: boolean) => void;
}

export default function NotificationBar({
  status,
  message,
  time = 3000,
  setAtivar,
}: NotificationBarProps) {
  const translateY = useRef(new Animated.Value(-120)).current;

  useEffect(() => {
    abrir();

    const timer = setTimeout(() => {
      fechar();
    }, time);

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
      setAtivar(false);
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

      case 'pending':
        return {
          backgroundColor: '#ca8a04',
          Icon: Clock3,
        };

      case 'information':
        return {
          backgroundColor: '#2563eb',
          Icon: Info,
        };

      default:
        return {
          backgroundColor: '#2563eb',
          Icon: Info,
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