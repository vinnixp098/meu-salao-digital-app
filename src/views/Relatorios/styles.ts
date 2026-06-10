import { StyleSheet } from 'react-native';
import { Colors, Radius, Spacing } from '../../core/config/appConfig';

export const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: Colors.background },
  content: { flex: 1, padding: Spacing.md },
  summaryCard: {
    backgroundColor: Colors.white,
    borderRadius: Radius.lg,
    padding: Spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    marginBottom: Spacing.md,
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 1,
    shadowRadius: 6,
    elevation: 3,
  },
  summaryInfo: { flex: 1 },
  summaryLabel: { fontSize: 11, color: Colors.dark2 },
  summaryValue: { fontSize: 16, fontWeight: '800', color: Colors.dark1 },
  divider: { width: 1, height: 32, backgroundColor: 'rgba(74,64,53,0.12)' },
  dateRow: {
    flexDirection: 'row',
    gap: Spacing.sm,
    marginBottom: Spacing.sm,
  },
  dateField: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    backgroundColor: Colors.white,
    borderRadius: Radius.md,
    borderWidth: 1,
    borderColor: 'rgba(74,64,53,0.18)',
    paddingHorizontal: Spacing.sm,
    paddingVertical: 10,
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 1,
    shadowRadius: 3,
    elevation: 1,
  },
  dateTexts: { flex: 1 },
  dateLabel: { fontSize: 10, color: Colors.dark2, fontWeight: '600' },
  dateValue: { fontSize: 13, color: Colors.dark1, fontWeight: '700' },
  filtersToggleRow: { marginBottom: Spacing.md },

  filterToggleBtn: {
    alignSelf: 'flex-start',
    borderRadius: Radius.md,
    paddingHorizontal: Spacing.md,
    paddingVertical: 11,
    borderWidth: 1,
    borderColor: 'rgba(74,64,53,0.18)',
    backgroundColor: Colors.white,
  },
  filterToggleText: { fontSize: 13, fontWeight: '700', color: Colors.dark1 },

  searchRow: { marginBottom: Spacing.md },

  statusSelectRow: { marginBottom: Spacing.md },
  statusSelectBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: Colors.white,
    borderRadius: Radius.md,
    borderWidth: 1,
    borderColor: 'rgba(74,64,53,0.18)',
    paddingHorizontal: Spacing.sm,
    paddingVertical: 12,
  },
  statusSelectValue: { fontSize: 13, fontWeight: '700', color: Colors.dark1 },
  statusSelectChevron: {
    width: 8,
    height: 8,
    borderRightWidth: 2,
    borderBottomWidth: 2,
    borderColor: Colors.dark2,
    transform: [{ rotate: '45deg' }],
    marginLeft: 10,
  },

  statusDropdown: {
    backgroundColor: Colors.white,
    borderRadius: Radius.md,
    borderWidth: 1,
    borderColor: 'rgba(74,64,53,0.18)',
    marginTop: Spacing.sm,
    overflow: 'hidden',
  },
  statusDropdownItem: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: 12,
  },
  statusDropdownItemActive: {
    backgroundColor: 'rgba(74,64,53,0.08)',
  },
  statusDropdownText: { fontSize: 13, fontWeight: '600', color: Colors.dark1 },
  statusDropdownTextActive: { color: Colors.gradientEnd },

  list: { paddingBottom: Spacing.xl },
  empty: { textAlign: 'center', color: Colors.dark2, marginTop: Spacing.xl },

  row: {
    backgroundColor: Colors.white,
    borderRadius: Radius.md,
    padding: Spacing.md,
    marginBottom: Spacing.sm,
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 1,
    shadowRadius: 4,
    elevation: 2,
  },
  rowMain: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  rowCliente: { fontSize: 14, fontWeight: '700', color: Colors.dark1, flex: 1 },
  rowInfo: { fontSize: 12, color: Colors.dark2, marginBottom: 1 },
  rowFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: Spacing.sm,
  },
  rowValor: { fontSize: 14, fontWeight: '700', color: Colors.gradientEnd },
  detailsBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: Radius.sm,
    backgroundColor: 'rgba(212,165,165,0.12)',
    borderWidth: 1,
    borderColor: 'rgba(196,133,90,0.25)',
  },
  detailsBtnText: { fontSize: 12, color: Colors.gradientEnd, fontWeight: '700' },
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
  topRow: { flexDirection: 'row', alignItems: 'center', gap: Spacing.sm, marginBottom: 0 },
  searchWrap: { flex: 1 },
  addBtn: { borderRadius: Radius.md, overflow: 'hidden' },
  addBtnGradient: { width: 46, height: 46, alignItems: 'center', justifyContent: 'center', borderRadius: Radius.md },
  selectWrap: { marginVertical: Spacing.sm, zIndex: 10, flex: 1 },
  selectBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', backgroundColor: Colors.white, borderRadius: Radius.md, borderWidth: 1, borderColor: 'rgba(74,64,53,0.18)', paddingHorizontal: Spacing.md, paddingVertical: 11 },
  selectValue: { fontSize: 13, fontWeight: '600', color: Colors.dark1 },
  dropdown: { position: 'absolute', top: 46, left: 0, right: 0, backgroundColor: Colors.white, borderRadius: Radius.md, borderWidth: 1, borderColor: 'rgba(74,64,53,0.15)', shadowColor: Colors.shadow, shadowOffset: { width: 0, height: 4 }, shadowOpacity: 1, shadowRadius: 8, elevation: 10, overflow: 'hidden' },
  dropdownItem: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: Spacing.md, paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: 'rgba(74,64,53,0.06)' },
  dropdownItemActive: { backgroundColor: Colors.dark1 },
  dropdownText: { fontSize: 13, fontWeight: '600', color: Colors.dark1 },
  dropdownTextActive: { color: Colors.white },

});

export const modal = StyleSheet.create({
  container: { paddingBottom: Spacing.sm },
  banner: {
    borderRadius: Radius.lg,
    padding: Spacing.md,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  bannerName: { color: Colors.white, fontSize: 17, fontWeight: '800', flex: 1 },
  body: {
    backgroundColor: Colors.background,
    borderRadius: Radius.md,
    padding: Spacing.sm,
    marginBottom: Spacing.md,
    gap: 2,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(74,64,53,0.08)',
    gap: Spacing.sm,
  },
  rowIcon: {
    width: 32,
    height: 32,
    borderRadius: 8,
    backgroundColor: Colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 1,
    shadowRadius: 3,
    elevation: 1,
  },
  rowTexts: { flex: 1 },
  rowLabel: { fontSize: 11, color: Colors.dark2, fontWeight: '500' },
  rowValue: { fontSize: 14, color: Colors.dark1, fontWeight: '600', marginTop: 1 },
  rowValueHighlight: { color: Colors.gradientEnd, fontSize: 16, fontWeight: '800' },
  btn: { marginTop: Spacing.sm },
  sectionTitle: {
    color: Colors.white,
    fontSize: 15,
    fontWeight: '700',
    marginBottom: 12,
    marginTop: 8,
  },

  serviceCard: {
    backgroundColor: '#696969ff',
    borderRadius: 14,
    padding: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.05)',
  },

  serviceHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  serviceName: {
    color: Colors.white,
    fontSize: 15,
    fontWeight: '600',
    flex: 1,
  },

  serviceValue: {
    color: Colors.gradientEnd,
    fontSize: 15,
    fontWeight: '700',
  },

  serviceProfessional: {
    color: Colors.light1,
    fontSize: 13,
    marginTop: 6,
  },

  servicosContainer: {
    marginBottom: 12,
  },

  servicoItem: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "rgba(142, 18, 18, 0.06)",
    
  },

  servicoLeft: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },

  servicoInfo: {
    marginLeft: 8,
    flex: 1,
  },

  servicoNome: {
    color: Colors.dark2,
    fontSize: 14,
    fontWeight: "600",
  },

  servicoProfissional: {
    color: Colors.dark2,
    fontSize: 11,
  },

  servicoValor: {
    color: Colors.gradientEnd,
    fontSize: 13,
    fontWeight: "700",
  },

});
