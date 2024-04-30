import { StyleSheet, Dimensions, Platform } from 'react-native';
import { fontSize, fontName, sizeMmatters, colorName } from '../../../theme';

const screenWidth = Dimensions.get('screen').width;
const screenHeight = Dimensions.get('screen').height;

const styles = StyleSheet.create({
  // ========== Main View  Style ==========

  uiMainViewStyle: {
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

  // bottom  ui view Style
  bottomUiViewStyle: {
    width: '100%',
    height: '40%',
    alignItems: 'center',
    backgroundColor: colorName.whiteColor,
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
    paddingHorizontal: '3%',
    paddingTop: '2%',
    position: 'absolute',
    bottom: 0,
  },

  // cicrle view Style
  circleViewStyle: {
    width: screenWidth / 3.5,
    height: screenWidth / 3.5,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colorName.whiteColor,
    borderRadius: screenWidth / 3.5,
    top: -screenWidth / 7.5,
  },

  // cicrle image Style
  imgCircleTopStyle: {
    width: '70%',
    height: '70%',
  },

  // ========== title View  Style ==========
  titleViewStyle: {
    height: '55%',
    top: -screenWidth / 10,
    justifyContent: 'space-between',
  },

  // title text style
  titleTextStyle: {
    textAlign: 'center',
    fontSize: fontSize.font_2_2,
    fontFamily: fontName.Nunito_Bold,
    fontWeight: '700',
    color: colorName.bgPurpleColor,
  },

  // ========== amount View & Text  Style ==========
  amountTextStyle: {
    textAlign: 'center',
    fontSize: fontSize.font_5_5,
    fontFamily: fontName.Nunito_Bold,
    fontWeight: '700',
    color: colorName.yellowColor,
  },

  // ========== content View & Text  Style ==========
  contentTextStyle: {
    textAlign: 'center',
    fontSize: fontSize.font_2_0,
    fontFamily: fontName.Nunito_SemiBold,
    fontWeight: '600',
    color: colorName.bgPurpleColor,
  },

  // ========== Button View  Style ==========

  btnViewStyle: {
    width: '100%',
    position: 'absolute',
    bottom: 0,
  },

  //btn Claim Style
  btnClaimStyle: {
    flexDirection: 'row',
    width: '100%',
    height: screenWidth / 8,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colorName.bgPurpleColor,
    borderRadius: 10,
  },
  //btn claim text Style
  btnClaimTextStyle: {
    textAlign: 'center',
    fontSize: fontSize.font_2_2,
    fontFamily: fontName.Nunito_Bold,
    fontWeight: '700',
    color: colorName.whiteColor,
  },
});

export default styles;
