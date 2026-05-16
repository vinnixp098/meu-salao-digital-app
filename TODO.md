# TODO - Ajuste dos Modais (Detalhes e Criação)

- [x] Refatorar `src/components/Modal/CustomModal.tsx` para:
  - [x] header fixo
  - [x] body com scroll independente
  - [x] footer fixo (fora do scroll)
  - [x] remover `Pressable`/interceptor que atrapalha gestos/scroll
  - [x] melhorar `KeyboardAvoidingView` para não cortar conteúdo com teclado
- [x] Ajustar `src/views/Atendimento/AtendimentoScreen.tsx`:
  - [x] remover `ScrollView` do `StepCliente` (para não ter scroll aninhado)
  - [ ] garantir que a navegação/rodapé do modal de criação fica sempre visível

- [ ] Rodar build/test rápido (TypeScript) e validar que:
  - [ ] modal de detalhes mostra tudo e pode rolar
  - [ ] modal de criação permite preencher e confirmar sem ficar “invisível”

