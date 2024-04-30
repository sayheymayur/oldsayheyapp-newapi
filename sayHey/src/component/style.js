import { StyleSheet, Dimensions, Platform } from 'react-native';

const { width, height } = Dimensions.get('window');

const styles = StyleSheet.create({
  progerssDialogs: {
    alignSelf: 'center',
    alignContent: 'center',
    width: 15,
    alignItems: 'center',
    justifyContent: 'center'
  },
  viewStyle: {
    width: width,
    height: height,
  },
  headerView: {
    flexDirection: 'row',
    alignContent: 'center',
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    marginLeft: 10,
    marginTop: 50,
  },
  headerTouchableOpacity: {
    width: 30,
    height: 30
  },
  headerImageView: {
    width: 30,
    height: 30,
    marginLeft: 15
  },
  userRegisterTitelText: {
    color: 'white',
    fontFamily: 'Nunito-SemiBold',
    alignContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    fontSize: 24,
    lineHeight: 33,
    textAlign: 'center',
    flex: 1,
  },
  noRecordFound: {
    alignContent: 'center',
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    flex: 1,
  },
  noRecordNNoIntImageView: {
    width: width,
    height: height,
  },
  dailogTitle: {
    alignContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    justifyContent: 'center',
    color: 'black'
  },
  dailogImageBackground: {
    alignSelf: 'center',
    alignContent: 'center',
    alignItems: 'center',
    justifyContent: 'center'
  },
  dailogTextMessageTitle: {
    fontFamily: 'Nunito-Regular',
    fontSize: 16,
    lineHeight: 19,
    alignContent: 'center',
    textAlign: 'center',
    marginTop: 25,
    color: 'black'
  },
  dailogLogoImageMessage: {
    width: 120,
    height: 100,
    marginTop: 25,
    alignContent: 'center',
    alignItems: 'center',
    alignSelf: 'center'
  },
  loginButton: {
    // marginRight: 10,
    // flex: 1,
    width: width / 2 - 50,
    alignContent: 'center',
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'flex-start',
    borderRadius: 30,
    marginTop: 30,
    marginLeft: 15,
    backgroundColor: '#F5B700',
    height: 40,
  },
  loginButton1: {
    // marginRight: 10,
    // flex: 1,
    width: width / 2 - 50,
    alignContent: 'center',
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    borderRadius: 30,
    marginTop: 30,
    marginLeft: 15,
    backgroundColor: '#F5B700',
    height: 40,
  },
  yesNNoButton: {
    // marginRight: 10,
    width: 120,
    height: 40,
    marginLeft: 20,
    marginRight: 20,
    marginTop: 20,
    backgroundColor: 'white',
    borderColor: '#3229BF',
    borderWidth: 1,
    borderRadius: 30,
    alignContent: 'center',
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center'
  },
  yesNNoRowView: {
    flexDirection: 'row',
  },
  avtarButtonText: {
    color: "#2E1730",
    fontSize: 18,
    // height: 100,
    fontFamily: 'Nunito-SemiBold',
    textAlign: 'center',
    alignContent: 'center',
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
    textTransform: 'uppercase',
  },
  yesNNoText: {
    color: "black",
    fontSize: 16,
    marginBottom: 20,
    marginTop: 20,
    fontFamily: 'Nunito-SemiBold',
    textTransform: 'uppercase',
    textAlign: 'center',
    alignContent: 'center',
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
    // marginBottom: 10
  },
  avatarButtonContainer: {
    marginBottom: 25,
    marginTop: 35,
    height: 45,
    width: 320,
    alignContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    justifyContent: 'center'
  },
  yesNNoButtonContainer: {
    marginBottom: 25,
    marginTop: 35,
    width: 200,
    alignContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    justifyContent: 'center'
  },
  categoryDetailDailogView: {
    alignSelf: 'center',
    alignContent: 'flex-start',
    alignItems: 'flex-start',
    justifyContent: 'flex-start'
  },
  categoryDetailDailogImage: {
    width: width,
    height: height / 2.5,
    alignContent: 'center',
    alignItems: 'center',
    alignSelf: 'center'
  },
  categoryDetailDailogTextTitle: {
    fontFamily: 'Nunito-SemiBold',
    fontSize: 24,
    alignContent: 'flex-start',
    alignItems: 'flex-start',
    alignSelf: 'flex-start',
    textAlign: 'left',
    marginLeft: 15,
    color: '#3229BF',
    marginTop: 15
  },
  categoryDetailDailogTextDescription: {
    fontFamily: 'Nunito-Regular',
    fontSize: 16,
    alignContent: 'flex-start',
    alignItems: 'flex-start',
    alignSelf: 'flex-start',
    textAlign: 'left',
    marginLeft: 15,
    color: 'black',
    marginTop: 5,
  },
  footerRowView: {
    width: width,
    height: Platform.OS === 'ios' ? 60 : 70,
    backgroundColor: '#2E1730',
    flexDirection: 'row',
    alignContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    justifyContent: 'center',
    elevation: 10,
  },
  footerTouchButton: {
    flex: 1,
    flexDirection: 'column',
    alignContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    justifyContent: 'center',
  },
  footerImageIcon: {
    width: 25,
    height: 25,
    alignContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    justifyContent: 'center',
  },
  footerProfileImageIcon: {
    width: 35,
    height: 35,
    borderRadius: 15,
    alignContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    justifyContent: 'center',
    tintColor: 'white'
  },
  flexView: {
    flex: 1
  },
  lineButtonView: {
    backgroundColor: '#F5B700',
    height: 2,
    width: 50,
    alignContent: 'flex-start',
    alignItems: 'flex-start',
    alignSelf: 'center'
  },
})
export default styles;