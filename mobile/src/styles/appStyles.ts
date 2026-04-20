import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#f5ecdf',
  },
  toastWrap: {
    position: 'absolute',
    top: 14,
    left: 14,
    right: 14,
    zIndex: 10,
  },
  toastCard: {
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 14,
    backgroundColor: '#b75d45',
    borderWidth: 1,
    borderColor: '#8f412d',
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 8 },
    elevation: 8,
    gap: 4,
  },
  toastKicker: {
    color: '#ffe7d8',
    fontSize: 11,
    fontWeight: '800',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  toastTitle: {
    color: '#fff8f2',
    fontSize: 16,
    fontWeight: '800',
  },
  toastText: {
    color: '#fff2ea',
    fontSize: 13,
    lineHeight: 18,
  },
  scrollContent: {
    padding: 18,
    paddingTop: 86,
    gap: 16,
  },
  centeredState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
    padding: 24,
  },
  heroCard: {
    borderRadius: 28,
    padding: 24,
    backgroundColor: '#2f3e46',
    gap: 10,
  },
  kicker: {
    color: '#cad2c5',
    textTransform: 'uppercase',
    letterSpacing: 1.5,
    fontSize: 12,
    fontWeight: '700',
  },
  heroTitle: {
    color: '#fefae0',
    fontSize: 30,
    lineHeight: 34,
    fontWeight: '800',
  },
  heroText: {
    color: '#e9edc9',
    fontSize: 15,
    lineHeight: 22,
  },
  card: {
    borderRadius: 24,
    padding: 18,
    backgroundColor: '#fffaf4',
    gap: 14,
    borderWidth: 1,
    borderColor: '#e8dccf',
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 12,
  },
  row: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  toggleRow: {
    flexDirection: 'row',
    gap: 10,
  },
  toggleChip: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 999,
    backgroundColor: '#efe2d4',
  },
  toggleChipActive: {
    backgroundColor: '#8d5b4c',
  },
  toggleChipText: {
    color: '#6f5846',
    fontWeight: '700',
  },
  toggleChipTextActive: {
    color: '#fff7ef',
  },
  sectionTitle: {
    color: '#2f2724',
    fontSize: 22,
    fontWeight: '800',
  },
  sectionText: {
    color: '#6a5d55',
    fontSize: 14,
    lineHeight: 20,
  },
  stateTitle: {
    color: '#2f2724',
    fontSize: 22,
    fontWeight: '800',
  },
  stateText: {
    color: '#6a5d55',
    fontSize: 14,
  },
  fieldWrap: {
    gap: 8,
  },
  fieldLabel: {
    color: '#5e4c41',
    fontWeight: '700',
    fontSize: 13,
  },
  input: {
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#d9c6b5',
    backgroundColor: '#fff',
    paddingHorizontal: 14,
    paddingVertical: 12,
    color: '#2f2724',
    fontSize: 15,
  },
  inputMultiline: {
    minHeight: 88,
    textAlignVertical: 'top',
  },
  button: {
    borderRadius: 16,
    paddingHorizontal: 18,
    paddingVertical: 14,
    backgroundColor: '#8d5b4c',
    alignItems: 'center',
  },
  buttonCompact: {
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  buttonDanger: {
    backgroundColor: '#b75d45',
  },
  buttonMuted: {
    backgroundColor: '#70645d',
  },
  buttonDisabled: {
    opacity: 0.5,
  },
  buttonLabel: {
    color: '#fff8f2',
    fontSize: 14,
    fontWeight: '800',
  },
  listCard: {
    borderRadius: 18,
    padding: 14,
    backgroundColor: '#fbf4ec',
    gap: 8,
    borderWidth: 1,
    borderColor: '#eadccf',
  },
  badgeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 12,
  },
  listTitle: {
    color: '#2f2724',
    fontSize: 16,
    fontWeight: '800',
  },
  listMeta: {
    color: '#8b7c73',
    fontSize: 12,
    fontWeight: '600',
  },
  pill: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
    backgroundColor: '#d9b86c',
    marginBottom: 10,
  },
  pillPending: {
    backgroundColor: '#a18246',
  },
  pillApproved: {
    backgroundColor: '#6b8f71',
  },
  pillRejected: {
    backgroundColor: '#b75d45',
  },
  pillText: {
    color: '#fffef8',
    fontSize: 11,
    fontWeight: '800',
  },
  counter: {
    color: '#8d5b4c',
    fontSize: 13,
    fontWeight: '800',
  },
  notificationCard: {
    borderRadius: 18,
    padding: 14,
    backgroundColor: '#fff7ef',
    gap: 6,
    borderWidth: 1,
    borderColor: '#e8dccf',
  },
  notificationCardUnread: {
    borderColor: '#8d5b4c',
    backgroundColor: '#fceddf',
  },
});