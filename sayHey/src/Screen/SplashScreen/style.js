import { StyleSheet, Dimensions } from 'react-native';
const { width, height } = Dimensions.get('window');

const styles = StyleSheet.create({
  mainSafeAreaViewConainer: {
    flex: 1,
    backgroundColor: '#2E1730',
    justifyContent: 'center',
    alignContent: "center"
  },
  safeAreaViewConainer: {
    flex: 1,
    backgroundColor: '#2E1730',
    justifyContent: 'flex-start',
    alignContent: "flex-start"
  },
  splashImageLogo: {
    // width:120,
    width: width - 100,
    alignContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    justifyContent: 'center',
  },
  splashImageLogo1: {
    // width:120,
    width: width / 2 - 50,
    alignContent: 'center',
    alignItems: 'center',
    alignSelf: 'flex-start',
    justifyContent: 'center',
    marginLeft: 15,
  },
  dataViewContainer: {
    flexDirection: 'column',
    alignSelf: 'flex-start',
    alignContent: 'flex-start',
    justifyContent: 'flex-start',
    alignItems: 'flex-start',
    width: width - 20,
    marginLeft: 30,
    marginRight: 20,
  },
  splashTitleText: {
    color: 'white',
    fontFamily: 'Nunito-Bold',
    alignContent: 'flex-start',
    alignItems: 'flex-start',
    alignSelf: 'flex-start',
    fontSize: 38,
    lineHeight: 45,
    textAlign: 'left',
  },
  splashDescriptionText: {
    color: 'white',
    fontFamily: 'Nunito-Regular',
    alignContent: 'flex-start',
    alignItems: 'flex-start',
    alignSelf: 'flex-start',
    fontSize: 18,
    lineHeight: 25,
    marginTop: 10,
    marginRight: 20,
    textAlign: 'left',
  },
  splashSkipText: {
    color: 'black',
    fontFamily: 'Nunito-Regular',
    alignContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    // marginTop: 100,
    fontSize: 20,
    textAlign: 'center',
    // textDecorationStyle:
  },
  skipImage: {
    alignContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    width: 25,
    height: 25,
    // marginTop: 100,
    // textDecorationStyle:
  },
  paginationContainer: {
    // flex: 1,
    // position: 'absolute',
    alignSelf: 'flex-start',
    alignItems: 'flex-start',
    alignContent: 'flex-start',
    paddingVertical: 8,
    marginTop: 20,
    // marginTop: width / 2
  },
  paginationDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginHorizontal: 0
  },
  skipButtonView: {
    // flex: 1,
    marginTop: 10
  },
  skipButtonTouch: {
    marginBottom: 0,
    alignSelf: 'flex-end',
    alignContent: 'center',
    justifyContent: 'center',
    alignItems: 'flex-end',
    marginRight: 20,
    backgroundColor: '#F5B700',
    borderRadius: 50,
    height: 50,
    width: 50
  },
  userMobileRegisterImageBg1: {
    width: width,
  },
  login_logo: {
    // width:120,
    width: width / 2,
    height: width / 2,
    alignContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    justifyContent: 'center',
    marginTop: 20,
  },
  viewMessate: {
    alignContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    flex: 1,
    // marginTop: width / 2,
    justifyContent: 'center'
    // textDecorationStyle:
  },
  viewImage: {
    alignContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    flex: 1,
    justifyContent: 'flex-end',
    position: 'absolute',
    bottom: 0,

  },
  messateTextTitle: {
    color: '#2E1730',
    fontFamily: 'Nunito-Regular',
    alignContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    // marginTop: 100,
    fontSize: 48,
    lineHeight: 60,
    textAlign: 'center',
    // textDecorationStyle:
  },
  messateImage: {
    alignContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    width: width,
    top: 70
  },
})
export default styles;