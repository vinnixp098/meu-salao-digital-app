import { StyleSheet } from 'react-native';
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
    marginTop: Spacing.xl,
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
