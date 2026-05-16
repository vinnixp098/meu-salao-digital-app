import React from 'react';
import { View } from 'react-native';

// Splash removida: este arquivo fica apenas para não quebrar rotas/resíduos.
// O fluxo agora é controlado por app/index.tsx e pelo redirect em src/routes/useAuthRedirect.
export default function Splash() {
  return <View style={{ flex: 1 }} />;
}

