import { Dimensions, StyleSheet } from 'react-native';
import Colors from './Colors';

const screenWidth = Dimensions.get('screen').width;

export default GlobalStyle = StyleSheet.create({
  ErrorText: {
    color: Colors.ErrorRed,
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
  fullBtnText: {
    color: Colors.btnText,
    fontSize: 16,
    fontWeight: '500',
    textAlign: 'center',
  },
  agreementText: {
    marginTop: 10,
    fontSize: 10,
    textAlign: 'center',
    color: Colors.agreementText,
    fontWeight: '500',
    lineHeight: 14,
  },
});
