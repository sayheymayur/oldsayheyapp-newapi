import { StyleSheet, Dimensions, Platform } from 'react-native';
import { fontSize, fontName, sizeMmatters, colorName } from '../theme';
import { icChatWait } from '../theme/icons';

const screenWidth = Dimensions.get('screen').width;
const screenHeight = Dimensions.get('screen').height;

const LrChatScreenStyle = StyleSheet.create({
  // ========== Main View  Style ==========

  // Main view Style
  container: {
    flex: 1,
    width: screenWidth,
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colorName.whiteColor,
  },

  // Main view Style
  mainViewStyle: {
    width: '60%',
    height: '100%',
    padding: 0,
    backgroundColor: '#edfaf8',
  },

  // ========== Flatlist View  Style ==========

  // flatlist Style view
  flViewStyle: {
    flex: 1,

    paddingBottom: '15%',
    paddingTop: '3%',
    // paddingHorizontal: '3%',
  },

  //=============== Chat & Call fl View Style ===============

  // chat & call Fl View Style
  flMainViewStyle: {
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8,
    marginTop: '1%',
    paddingHorizontal: '1%',
    paddingVertical: '1%',
  },

  // img userProfile Style
  imgUserStyle: {
    width: screenWidth / 9,
    height: screenWidth / 9,
    borderRadius: screenWidth / 9,
    overflow: 'hidden',
    // backgroundColor: '#000',
  },

  // userName & last msg view Style
  userNameViewStyle: {
    flex: 1,
    //  height: sizeMmatters.size40,
    paddingHorizontal: '3%',
  },

  icBlueTickStyle: {
    width: screenWidth / 25,
    height: screenWidth / 25,
    overflow: 'hidden',
  },
  icStarStyle: {
    width: screenWidth / 28,
    height: screenWidth / 28,
    overflow: 'hidden',
  },

  // userName Text Style
  userNameTextStyle: {
    fontFamily: fontName.Nunito_Regular,
    fontWeight: '700',
    color: colorName.bgPurpleColor,
    fontSize: 18,
    paddingRight: '3%',
  },

  timerStyle: {
    width: '25%',
    height: screenWidth / 12,
    borderRadius: screenWidth / 12,
    backgroundColor: colorName.bgPurpleColor,
    justifyContent: 'center',
    alignItems: 'center',
  },

  timerTextStyle: {
    fontFamily: fontName.Nunito_Regular,
    fontWeight: '800',
    color: colorName.whiteColor,
    fontSize: 15,
  },

  offlibeTextStyle: {
    textAlign: 'center',
    fontFamily: fontName.Nunito_Regular,
    color: colorName.errorColor,
    fontSize: fontSize.font_1_4,
  },

  listenerHeadingStyle: {
    backgroundColor: 'white',
    width: '100%',
  },

  roundUIViewStyle: {
    width: '100%',
    height: '100%',
    alignItems: 'center',
    marginTop: 0,
    backgroundColor: '#ebe6e6',
    borderTopRightRadius: 30,
    borderTopLeftRadius: 30,
    flex: 1,
    flexWrap: 'wrap',
  },

  // CHAT MESSAGE STYLES

  msgStyle: {
    borderBottomRightRadius: 9,
    borderBottomLeftRadius: 9,
    borderTopRightRadius: 9,
    padding: 9,
    margin: 5,
    marginLeft: 3,
    backgroundColor: 'white',
    color: 'black',
    fontWeight: '400',
    alignSelf: 'flex-start',

    minHeight: 50,
    minWidth: 50,
    maxWidth: '80%',
  },

  msgTextStyle: {
    fontSize: 16,
    fontWeight: '400',
    color: 'black',
    margin: 0,
  },

  msgTimeStyle: {
    fontSize: 10,
    color: 'grey',
    alignSelf: 'flex-end',
    margin: 0,
  },

  myMsg: {
    backgroundColor: '#2E1730',
    color: 'white',
    alignSelf: 'flex-end',

    borderTopRightRadius: 0,
    borderTopLeftRadius: 9,
  },

  msgInputViewStyle: {
    backgroundColor: 'white',
    padding: 5,
    position: 'absolute',
    bottom: 1,
    width: '100%',
    maxHeight: 100,
  },

  msgInputStyle: {
    backgroundColor: '#F2F2F2',
    borderRadius: 15,
    padding: 4,
    margin: 10,
    width: '85%',
    maxHeight: '100%',
    overflow: 'scroll',
  },

  msgSendStyle: {
    position: 'absolute',
    right: 10,
    bottom: 15,
    zIndex: 5,
    width: 35,
    height: 35,
    borderRadius: 20,
    paddingTop: 10,
    paddingRight: 16,
    paddingBottom: 10,
    paddingLeft: 16,
    backgroundColor: colorName.bgPurpleColor,
  },

  msgWarningStyle: {
    margin: 3,
    borderRadius: 7,
    padding: 14,
    position: 'absolute',
    bottom: 105,
    backgroundColor: '#F5B70033',
    borderRadius: 7,
    flexDirection: 'row',
    alignItems: 'flex-start',
    width: '98%',
    alignSelf: 'center',
    flex: 1,
  },

  msgWarningTextStyle: {
    fontWeight: '500',
    color: '#2E1730',
    margin: 5,
  },

  msgWarningIconStyle: {
    width: 17,
    height: 17,
    color: '#2E1730',
  },

  msgRateUsStyle: {
    margin: 3,
    borderRadius: 7,
    padding: 9,
    backgroundColor: 'white',
    position: 'absolute',
    bottom: 15,
    flexDirection: 'row',

    width: '98%',
    alignSelf: 'center',
    flex: 1,
  },

  msgRateUsTextStyle: {
    fontSize: 15,
    fontWeight: '400',
    color: '#2E1730',
    marginTop: 2,
  },

  msgRateUsStarContainerStyle: {
    flexDirection: 'row',
    alignContent: 'center',
    alignItems: 'center',
    alignSelf: 'flex-start',
    justifyContent: 'center',
    marginTop: 10,
  },

  msgRateUsStarButtonStyle: {
    width: 33,
    height: 33,
    justifyContent: 'center',
  },

  msgRateUsStarStyle: {
    width: 30,
    height: 30,
    alignContent: 'center',
    alignItems: 'center',
  },

  chatStartMsgStyle: {
    padding: 5,
    alignSelf: 'center',
    backgroundColor: '#F5B70033',
    color: '#2E1730',
    fontWeight: '600',
    width: '90%',
    alignItems: 'center',
    borderRadius: 10,
  },

  chatStartMsgTextStyle: {
    color: '#2E1730',
    fontWeight: '400',
  },

  hurryUpStyle: {
    margin: 10,
    padding: 14,
    position: 'absolute',
    top: '30%',
    backgroundColor: 'white',
    borderRadius: 15,
    paddingHorizontal: 35,
    alignSelf: 'center',
    width: '72%',

    shadowColor: '#000',
    shadowOffset: {
      width: 20,
      height: 20,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },

  hurryUpIconStyle: {
    width: 80,
    height: 80,
    alignSelf: 'center',
  },

  hurryUpButtonStyle: {
    padding: 10,
    backgroundColor: '#2E1730',
    margin: 4,
    borderRadius: 8,
  },

  startSoonStyle: {
    margin: 3,
    borderRadius: 7,
    padding: 15,
    backgroundColor: 'white',
    position: 'absolute',
    bottom: 15,
    flexDirection: 'row',
    alignItems: 'space-between',
    width: '98%',
    alignSelf: 'center',
    flex: 1,
  },

  startSoonTextStyle: {
    color: '#2E1730',
    width: '80%',
    fontWeight: '500',
    fontSize: 14,
  },

  startSoonTimeText: {
    backgroundColor: '#2E1730',
    color: 'white',
    padding: 12,
    flexWrap: 'wrap',
    borderRadius: 6,
  },

  icChatWaitStyle: {
    width: 300,
    height: 300,
    alignSelf: 'center',
    marginTop: '30%',
  },
});

export default LrChatScreenStyle;
