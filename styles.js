import { StyleSheet, Dimensions } from 'react-native';

const { width, height } = Dimensions.get('window');

export const colors = {
  primary: '#4361ee',
  primaryDark: '#3a56d4',
  secondary: '#7209b7',
  accent: '#f72585',
  background: '#f8f9fa',
  card: '#ffffff',
  textDark: '#2b2d42',
  textLight: '#6c757d',
  textWhite: '#ffffff',
  placeholderLight: '#adb5bd',
  border: '#dee2e6',
  success: '#4bb543',
  error: '#dc3545',
  warning: '#ffc107',
  info: '#17a2b8'
};

const styles = StyleSheet.create({
  // ===== LAYOUT CONTAINERS =====
  container: {
    flex: 1,
    backgroundColor: colors.background,
    paddingHorizontal: 20,
    paddingTop: 40,
  },
  
  formContainer: {
    flex: 1,
    justifyContent: 'flex-start',
    paddingTop: 20,
  },
  
  listContainer: {
    flex: 1,
    backgroundColor: colors.background,
  },
  
  // ===== TYPOGRAPHY =====
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: colors.textDark,
    textAlign: 'center',
    marginBottom: 10,
  },
  
  subtitle: {
    fontSize: 18,
    color: colors.textLight,
    textAlign: 'center',
    marginBottom: 30,
    lineHeight: 24,
  },
  
  formTitle: {
    fontSize: 28,
    fontWeight: '700',
    color: colors.textDark,
    textAlign: 'center',
    marginBottom: 30,
  },
  
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.textDark,
    marginBottom: 8,
    marginLeft: 4,
  },
  
  buttonText: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.textWhite,
    textAlign: 'center',
  },
  
  listItemName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.textDark,
    marginBottom: 4,
  },
  
  listItemDetails: {
    fontSize: 14,
    color: colors.textLight,
    lineHeight: 20,
  },
  
  emptyListText: {
    fontSize: 16,
    color: colors.textLight,
    textAlign: 'center',
    fontStyle: 'italic',
    marginTop: 20,
  },
  
  // ===== FORM ELEMENTS =====
  input: {
    backgroundColor: colors.card,
    borderWidth: 2,
    borderColor: colors.border,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
    color: colors.textDark,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  
  inputFocused: {
    borderColor: colors.primary,
    shadowColor: colors.primary,
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
  
  // ===== BUTTONS =====
  button: {
    borderRadius: 12,
    paddingVertical: 16,
    paddingHorizontal: 24,
    marginVertical: 8,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  
  homeButton: {
    backgroundColor: colors.primary,
    borderRadius: 16,
    paddingVertical: 18,
    paddingHorizontal: 24,
    marginVertical: 12,
    width: '100%',
    alignItems: 'center',
    shadowColor: colors.primary,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 8,
  },
  
  submitButton: {
    backgroundColor: colors.primary,
    marginTop: 20,
  },
  
  secondaryButton: {
    backgroundColor: colors.secondary,
  },
  
  // ===== LIST STYLES =====
  list: {
    flex: 1,
    paddingHorizontal: 20,
  },
  
  listHeader: {
    paddingVertical: 20,
    alignItems: 'center',
    backgroundColor: colors.background,
  },
  
  listItemContainer: {
    backgroundColor: colors.card,
    padding: 20,
    borderRadius: 12,
    marginVertical: 6,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.2,
    shadowRadius: 2,
    elevation: 3,
    borderLeftWidth: 4,
    borderLeftColor: colors.primary,
  },
  
  separator: {
    height: 1,
    backgroundColor: colors.border,
    marginVertical: 4,
  },
  
  emptyListContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40,
  },
  
  // ===== LOADING & STATES =====
  activityIndicatorWrapper: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.background,
  },
  
  // ===== CARD STYLES =====
  card: {
    backgroundColor: colors.card,
    borderRadius: 16,
    padding: 20,
    marginVertical: 8,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 4,
  },
});

export default styles;