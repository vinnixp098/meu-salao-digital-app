import { StyleSheet } from 'react-native';
import {
  Colors,
  Radius,
  Spacing,
} from '../../core/config/appConfig';

export const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: Colors.background,
  },

  content: {
    padding: Spacing.md,
    gap: 12,
  },

  userCard: {
    backgroundColor: Colors.dark1,
    borderRadius: Radius.lg,
    paddingHorizontal: 16,
    paddingVertical: 10,
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 16,
  },

  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: Colors.gradientStart,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },

  avatarText: {
    color: Colors.white,
    fontSize: 28,
    fontWeight: '800',
  },

  userInfo: {
    flex: 1,
  },

  userName: {
    color: Colors.white,
    fontSize: 18,
    fontWeight: '700',
  },

  userEmail: {
    color: Colors.dark1,
    fontSize: 13,
    marginTop: 2,
  },

  userCompany: {
    color: Colors.white,
    fontSize: 14,
    marginTop: 8,
  },

  userPerfil: {
    color: Colors.gradientStart,
    fontSize: 13,
    marginTop: 2,
    fontWeight: '600',
  },

  sectionTitle: {
    color: Colors.dark1,
    fontSize: 16,
    fontWeight: '700',
    marginTop: 12,
    marginBottom: 4,
  },

  menuItem: {
    backgroundColor: Colors.dark1,
    borderRadius: Radius.lg,
    paddingHorizontal: 16,
    paddingVertical: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  menuLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },

  menuText: {
    color: Colors.white,
    fontSize: 15,
    fontWeight: '600',
  },
});