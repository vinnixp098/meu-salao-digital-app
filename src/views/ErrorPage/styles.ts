import { StyleSheet } from 'react-native';
import { Colors, Spacing } from '../../core/config/appConfig';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
    alignItems: 'center',
    justifyContent: 'center',
    padding: Spacing.lg,
    gap: Spacing.md,
  },
  title: {
    fontSize: 22,
    fontWeight: '800',
    color: Colors.dark1,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 14,
    color: Colors.dark2,
    textAlign: 'center',
  },
  btn: { width: '100%', marginTop: Spacing.sm },
});
