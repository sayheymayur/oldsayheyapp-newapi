import { StyleSheet, Dimensions, Platform } from 'react-native';
import { fontSize, fontName, sizeMmatters, colorName } from '../../../theme';

const screenWidth = Dimensions.get('screen').width;
const screenHeight = Dimensions.get('screen').height;

const styles = StyleSheet.create({
  // ========== Main View  Style ==========

  profileMainViewStyle: {
    width: screenWidth,
    height: screenHeight,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colorName.blackRgbaColor3, // transparent
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    zIndex: 10,
    position: 'absolute',
    bottom: 0,
  },

  // profile  ui view Style
  profileUiViewStyle: {
    width: '65%',
    height: '40%',
    // justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colorName.whiteColor,
    borderRadius: 20,

    paddingHorizontal: '3%',
    paddingTop: '2%',
  },

  // img userProfile Style
  imgUserStyle: {
    width: screenWidth / 4,
    height: screenWidth / 4,
    borderRadius: screenWidth / 4,
    overflow: 'hidden',
  },

  cancelViewStyle: {
    width: '100%',
    height: screenWidth / 15,
    // justifyContent: 'center',
    alignItems: 'flex-end',
  },
  cancelTouchableStyle: {
    width: screenWidth / 15,
    height: screenWidth / 15,
    // justifyContent: 'center',
    alignItems: 'center',
  },
  icCancelStyle: {
    width: '100%',
    height: '100%',
  },

  // description row view Style
  desRowViewStyle: {
    width: '100%',
    marginTop: '3%',
  },

  // user Name text Style
  userNameTextStyle: {
    textAlign: 'center',
    fontFamily: fontName.Nunito_Regular,
    fontWeight: '700',
    color: colorName.bgPurpleColor,
    fontSize: fontSize.font_2_0,
  },

  // description text Style
  desTextStyle: {
    marginTop: '5%',
    textAlign: 'center',
    fontFamily: fontName.Nunito_SemiBold,
    fontWeight: '400',
    color: colorName.bgPurpleColor,
    fontSize: fontSize.font_1_8,
  },

  timerTextStyle: {
    marginTop: '8%',
    textAlign: 'center',
    fontFamily: fontName.Nunito_Regular,
    fontWeight: '700',
    color: colorName.successGreenColor,
    fontSize: fontSize.font_3_0,
  },

  // ========== btn View  Style ==========

  btnStartViewStyle: {
    width: '100%',
    height: screenWidth / 15,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: '5%',
    position: 'absolute',
    bottom: '10%',
  },
  btnStartTouchableStyle: {
    width: '100%',
    height: screenWidth / 10,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8,
    backgroundColor: colorName.bgPurpleColor,
  },

  btnTextStyle: {
    textAlign: 'center',
    fontFamily: fontName.Nunito_Regular,
    fontWeight: '700',
    color: colorName.whiteColor,
    fontSize: fontSize.font_2_2,
  },
});

export default styles;
