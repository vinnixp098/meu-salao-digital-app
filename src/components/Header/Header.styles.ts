import { StyleSheet } from 'react-native';
import { Colors, Spacing } from '../../core/config/appConfig';

export const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.dark1,
    paddingHorizontal: Spacing.md,
    paddingTop: 52,
    paddingBottom: Spacing.md,
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 1,
    shadowRadius: 8,
    elevation: 6,
  },
  appName: {
    color: Colors.light1,
    fontSize: 18,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  userName: {
    color: Colors.gradientStart,
    fontSize: 12,
    marginTop: 2,
  },
  logoutBtn: {
    padding: Spacing.sm,
    borderRadius: 8,
    backgroundColor: 'rgba(255,255,255,0.1)',
  },

  userPerfil: {
  
    padding: 4,
    borderRadius: 8,
    color: "white",
    fontSize: 10,
    backgroundColor: '#5A8A6A',
  }

});
