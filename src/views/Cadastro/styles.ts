import { Platform, StyleSheet } from 'react-native';
import { Colors, Radius, Spacing } from '../../core/config/appConfig';

export const styles = StyleSheet.create({
  bg: { flex: 1 },
  flex: { flex: 1 },
  center: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: Spacing.lg,
  },
  logoWrap: {
    alignItems: 'center',
    borderRadius: 10,
    marginBottom: Spacing.xl,
  },
  appName: {
    color: Colors.light1,
    fontSize: 26,
    fontWeight: '800',
    marginTop: Spacing.sm,
    letterSpacing: 0.5,
  },
  subtitle: {
    color: Colors.gradientStart,
    fontSize: 13,
    marginTop: 4,
  },
  card: {
    borderRadius: Radius.xl,
    padding: Spacing.md,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.12)',
  },
  cardTitle: {
    color: Colors.light1,
    fontSize: 20,
    fontWeight: '700',
    marginBottom: Spacing.lg,
  },
  inputWrap: {
    marginBottom: Spacing.md,
  },
  label: {
    color: 'rgba(250,250,250,0.7)',
    fontSize: 12,
    marginBottom: 6,
    fontWeight: '600',
  },
  input: {
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: Radius.md,
    paddingHorizontal: Spacing.md,
    paddingVertical: 12,
    color: Colors.light1,
    fontSize: 15,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.15)',
  },
  btn: {
    marginTop: Spacing.sm,
  },
  hint: {
    color: 'rgba(255, 255, 255, 0.67)',
    fontSize: 15,
    textAlign: 'center',
    textDecorationLine: 'underline',
    marginTop: Spacing.md,
  },
  logo: {
    width: 90,
    height: 90,
    resizeMode: 'contain',
    marginBottom: 10,
    borderRadius: 50,
    borderColor: "#fff",
    // borderWidth: 
  },
  overlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.45)',
  },

  kavoid: {
    width: '100%',
    alignItems: 'center',
  },

  sheet: {
    width: '88%',
    backgroundColor: Colors.light1,
    borderRadius: 28,

    paddingHorizontal: 22,
    paddingTop: 22,
    paddingBottom: Platform.OS === 'ios' ? 30 : 22,

    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 10,
    },
    shadowOpacity: 0.12,
    shadowRadius: 20,
    elevation: 10,
  },

  header: {
    marginTop: 30,
    flexDirection: 'column',
    // justifyContent: 'space-between',
    gap: 10,

    alignItems: 'center',
  },

  iconWrapper: {
    // width: "100%",
    marginBottom: 10,
    flex: 1,
    height: 52,
    borderRadius: 18,
    backgroundColor: 'rgba(0,122,255,0.10)',

    justifyContent: 'center',
    alignItems: 'center',
  },

  closeBtn: {
    width: 36,
    height: 36,
    borderRadius: 12,
    backgroundColor: 'rgba(0,0,0,0.05)',

    justifyContent: 'center',
    alignItems: 'center',
  },

  title: {
    fontSize: 24,
    fontWeight: '700',
    color: Colors.dark1,
    marginBottom: 12,
  },

  description: {
    fontSize: 15,
    lineHeight: 24,
    color: 'rgba(0,0,0,0.72)',
    marginBottom: 10,
  },

  emailBox: {
    marginTop: 18,
    marginBottom: 18,

    backgroundColor: 'rgba(0,122,255,0.06)',
    borderRadius: 18,

    paddingVertical: 16,
    paddingHorizontal: 14,

    borderWidth: 1,
    borderColor: 'rgba(0,122,255,0.12)',
  },

  emailLabel: {
    fontSize: 13,
    color: 'rgba(0,0,0,0.55)',
    marginBottom: 6,
  },

  email: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.accent1,
  },

  helper: {
    fontSize: 14,
    lineHeight: 22,
    color: 'rgba(0,0,0,0.55)',
  },

  footer: {
    marginTop: 28,
  },

  submitBtn: {
    height: 56,
    borderRadius: 18,
    backgroundColor: Colors.accent1,

    justifyContent: 'center',
    alignItems: 'center',

    shadowColor: Colors.accent1,
    shadowOffset: {
      width: 0,
      height: 6,
    },
    shadowOpacity: 0.25,
    shadowRadius: 12,
    elevation: 5,
  },

  cancelBtn: {
    marginTop: 10,
    height: 56,
    borderRadius: 18,
    backgroundColor: Colors.statusCancelado,

    justifyContent: 'center',
    alignItems: 'center',

    shadowColor: Colors.accent1,
    shadowOffset: {
      width: 0,
      height: 6,
    },
    shadowOpacity: 0.25,
    shadowRadius: 12,
    elevation: 5,
  },

  submitText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '700',
  },
  passwordContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255,255,255,0.1)",
    borderRadius: Radius.md,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.15)",
  },

  passwordInput: {
    flex: 1,
    paddingHorizontal: Spacing.md,
    paddingVertical: 12,
    color: Colors.light1,
    fontSize: 15,
  },

  eyeButton: {
    paddingHorizontal: 12,
  },
});
