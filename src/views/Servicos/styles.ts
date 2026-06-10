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
    flex: 1,
    padding: 16,
  },

  sectionTitle: {
    fontSize: 22,
    fontWeight: '700',
    // marginBottom: 16,
  },

  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF',
    padding: 14,
    borderRadius: 14,
    marginBottom: 10,
    elevation: 2,
  },

  cardIcon: {
    marginRight: 12,
  },

  cardTitle: {
    fontSize: 16,
    fontWeight: '700',
  },

  cardSubtitle: {
    color: '#666',
    marginTop: 2,
  },

  promocao: {
    color: '#1F9D55',
    marginTop: 4,
    fontWeight: '600',
  },

  fab: {
    position: 'absolute',
    right: 20,
    bottom: 20,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: Colors.gradientStart,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 5,
  },

  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'flex-end',
  },

  modal: {
    backgroundColor: '#FFF',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 20,
  },

  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },

  modalTitle: {
    fontSize: 20,
    fontWeight: '700',
  },

  input: {
    borderWidth: 1,
    borderColor: '#DDD',
    borderRadius: 12,
    paddingHorizontal: 12,
    height: 50,
    marginBottom: 12,
  },

  switchRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },

  switchLabel: {
    fontSize: 15,
  },


  deleteButton: {
    marginTop: 12,
    backgroundColor: '#E53935',
    height: 50,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },

  deleteText: {
    color: '#FFF',
    fontWeight: '700',
  },

  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 80,
    paddingHorizontal: 30,
  },

  emptyTitle: {
    marginTop: 12,
    fontSize: 18,
    fontWeight: '700',
    color: Colors.dark1,
  },

  emptyText: {
    marginTop: 8,
    textAlign: 'center',
    color: '#777',
    fontSize: 14,
    lineHeight: 20,
  },

  fieldLabel: {
  fontSize: 13,
  fontWeight: '600',
  color: Colors.dark1,
  marginBottom: 6,
  marginTop: 8,
},

saveButton: {
  backgroundColor: '#16A34A',
  height: 52,
  borderRadius: 14,
  justifyContent: 'center',
  alignItems: 'center',
  marginTop: 20,
  elevation: 2,
},

saveText: {
  color: Colors.white,
  fontSize: 16,
  fontWeight: '700',
},
});