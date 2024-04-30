import { StyleSheet, Dimensions } from 'react-native';
const { width, height } = Dimensions.get('window');
const styles = StyleSheet.create({
  btnClickContain: {
    flexDirection: 'row',
    width: width,
    height: 45,
    flex: 1,
    // marginTop: 5,
    // marginBottom: 5,
  },
  btnContainer: {
    width: width,
    paddingLeft: 20,
    // paddingTop: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start'
  },
  btnIcon: {
    height: 25,
    width: 25,
    tintColor:'#2E1730'
  },
  btnText: {
    fontSize: 16,
    marginLeft: 10,
    marginTop: -5,
    fontFamily: 'Nunito-Regular',
    color: '#2E1730'
  }
});

export default styles;
