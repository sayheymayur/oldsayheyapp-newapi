import { Dimensions, StyleSheet } from 'react-native';
import Colors from './Colors';

const screenWidth = Dimensions.get('screen').width;
const width = Dimensions.get('window').width;

export default GlobalStyle = StyleSheet.create({
  ErrorText: {
    color: Colors.errorRed,
    textAlign: 'left',
    marginTop: 5,
  },
  fullBtn: {
    width: '100%',
    height: screenWidth / 8,
    alignContent: 'center',
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: Colors.borderGrey,
  },
  fullBtn: {
    width: '100%',
    height: screenWidth / 8,
    alignContent: 'center',
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: Colors.borderGrey,
  },
  fullBtnText: {
    color: Colors.btnText,
    fontSize: 16,
    fontWeight: '500',
    textAlign: 'center',
  },
  halfBtn: {
    width: screenWidth * 0.5,
    height: screenWidth / 8,
    alignContent: 'center',
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    borderRadius: 12,
    flexDirection: 'row',
  },
  smallBtn: {
    minWidth: screenWidth * 0.3,
    height: screenWidth / 9,
    alignContent: 'center',
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    borderRadius: 12,
    flexDirection: 'row',
  },
  agreementText: {
    marginTop: 10,
    fontSize: 10,
    textAlign: 'center',
    color: Colors.agreementText,
    fontWeight: '500',
    lineHeight: 14,
  },
  paddingHorizontal: {
    paddingHorizontal: screenWidth * 0.08,
  },
});
