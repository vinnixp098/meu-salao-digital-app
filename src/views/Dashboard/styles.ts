import { StyleSheet } from 'react-native';
import { Colors, Radius, Spacing } from '../../core/config/appConfig';

export const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: Colors.background },
  content: { padding: Spacing.md, paddingBottom: Spacing.xl },
  periodoRow: {
    flexDirection: 'row',
    gap: Spacing.sm,
    marginBottom: Spacing.md,
    marginTop: Spacing.sm,
  },
  periodoChip: {
    flex: 1,
    paddingVertical: 8,
    borderRadius: Radius.xl,
    alignItems: 'center',
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: 'rgba(74,64,53,0.15)',
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 1,
    shadowRadius: 3,
    elevation: 1,
  },
  periodoChipActive: {
    backgroundColor: Colors.dark1,
    borderColor: Colors.dark1,
  },
  periodoText: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.dark1,
  },
  periodoTextActive: {
    color: Colors.white,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.dark1,
    marginBottom: Spacing.sm,
  },
  kpiRow: {
    flexDirection: 'row',
    gap: Spacing.sm,
    marginBottom: Spacing.sm,
  },
  kpi: { flex: 1 },
  list: { paddingBottom: Spacing.xl },
  empty: { textAlign: 'center', color: Colors.dark2, marginTop: Spacing.xl },
});
