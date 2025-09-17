import { StyleSheet } from 'react-native';
import { primaryColor } from '../theme/color';

const commonStyles = StyleSheet.create({
  page: {
    padding: 20,
    paddingTop: 5,
  },

  pageBgWhite: {
    backgroundColor: 'white',
    padding: 20,
    paddingTop: 0,
    flex: 1,
  },

  pageBetween: {
    flex: 1,
    padding: 20,
    paddingTop: 0,
    maxHeight: '100%',
    // height: '100%',
    justifyContent: 'space-between',
  },

  pageCenter: {
    flex: 1,
    padding: 20,
    paddingTop: 0,
    maxHeight: '100%',
    // height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },

  button: {
    padding: 13,
    alignItems: 'center',
    backgroundColor: primaryColor,
    borderRadius: 5,
  },

  buttonText: {
    color: 'white',
    fontSize: 15,
    letterSpacing: 0.5,
    fontWeight: '600',
  },

  inputBox: {
    marginTop: 3,
    backgroundColor: 'white',
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.03,
    shadowRadius: 3,
    borderColor: 'lightgrey',
    borderWidth: 1,
  },

  inputField: {
    padding: 15,
    fontSize: 14,
    color: 'black',
  },

  smallText: {
    fontSize: 15,
    fontWeight: '600',
    marginTop: 15,
    letterSpacing: 0.3,
  },

  borderBottom: {
    borderBottomColor: '#c9c9c9',
    borderBottomWidth: 1,
    marginTop: 8,
    borderRadius: 50,
  },

  textNonSelected: {
    backgroundColor: '#e8e8e8',
    padding: 5,
    paddingHorizontal: 15,
    borderRadius: 5,
    fontWeight: '600',
    fontSize: 15,
  },

  textSelected: {
    backgroundColor: primaryColor,
    color: 'white',
    fontWeight: '600',
    fontSize: 14,
    padding: 2,
    paddingHorizontal: 15,
    borderRadius: 5,
  },
  barcodeScanner: {
    width: '100%',
    backgroundColor: 'grey',
    height: 200,
    borderRadius: 10,
  },

  barcodeResultCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    padding: 15,
    backgroundColor: 'white',
    borderRadius: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 3,
    marginTop: 15,
  },

  barcodeResultTitle: {
    fontSize: 16,
    fontWeight: '500',
  },

  barcodeResultDescription: {
    fontSize: 15,
    marginTop: 5,
    color: '#4a4949',
  },

  rowCenter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 20,
  },

  rowBetween: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 20,
  },
});

export default commonStyles;
