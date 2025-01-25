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
    borderRadius: 5,
    borderWidth: 1,
    borderColor: Colors.borderGrey,
  },
  fullBtnText: {
    color: Colors.black,
    fontSize: 16,
    textAlign: 'center',
  },
  agreementText: {
    marginTop: 10,
    fontSize: 10,
    textAlign: 'center',
  },
});
