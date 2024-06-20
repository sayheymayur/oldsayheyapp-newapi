import { StyleSheet, Dimensions, Platform } from 'react-native';
import { fontSize, fontName, sizeMmatters, colorName } from '../../../theme';

const screenWidth = Dimensions.get('screen').width;
const screenHeight = Dimensions.get('screen').height;

const LrChatBookStyle = StyleSheet.create({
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
    paddingHorizontal: '5%',
  },

  // ========== Flatlist View  Style ==========

  // flatlist Style view
  flViewStyle: {
    flex: 1,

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
    width: screenWidth / 7,
    height: screenWidth / 7,
    borderRadius: screenWidth / 7,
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
    fontSize: fontSize.font_2_2,
    paddingRight: '3%',
  },

  btnGroupStyle: {
    flexDirection: 'row',
    padding: 7,
    alignContent: 'center',
    alignSelf: 'center',
    width: '100%',
  },

  bookBtn: {
    padding: 12,
    paddingVertical: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colorName.bgPurpleColor,
    borderRadius: 10,
    margin: 4,
    width: '48%',
  },

  //language Text Style
  languageTextStyle: {
    fontFamily: fontName.Nunito_Regular,
    fontWeight: '600',
    color: colorName.greyColor61,
    fontSize: fontSize.font_1_6,
    paddingBottom: '2%',
    paddingTop: '1%',
    marginLeft: -2,
  },

  payTouchableStyle: {
    width: '25%',
    height: screenWidth / 12,
    borderRadius: screenWidth / 12,
    justifyContent: 'center',
    alignItems: 'center',
  },

  payTextStyle: {
    fontFamily: fontName.Nunito_Regular,
    fontWeight: '800',
    color: colorName.bgPurpleColor,
    fontSize: fontSize.font_1_9,
  },

  offlibeTextStyle: {
    textAlign: 'center',
    fontFamily: fontName.Nunito_Regular,
    color: colorName.errorColor,
    fontSize: fontSize.font_1_4,
  },
});

export default LrChatBookStyle;
