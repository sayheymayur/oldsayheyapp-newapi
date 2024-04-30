import { StyleSheet, Dimensions, Platform } from 'react-native';
import { fontSize, fontName, sizeMmatters, colorName } from '../../../theme';

const screenWidth = Dimensions.get('screen').width;
const screenHeight = Dimensions.get('screen').height;

const styles = StyleSheet.create({
  // ========== Main View  Style ==========

  filterMainViewStyle: {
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

  // filter  ui view Style
  filterViewStyle: {
    width: '100%',
    height: Platform.OS == 'ios' ? '50%' : '55%',
    // justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colorName.whiteColor,
    paddingHorizontal: '2%',
    paddingTop: '2%',
    position: 'absolute',
    bottom: 0,
  },

  // ========== title View  Style ==========

  titleViewStyle: {
    flexDirection: 'row',
    width: '100%',
    height: screenWidth / 9,

    alignItems: 'center',
  },

  // title text Style
  titleTextStyle: {
    flex: 1,
    textAlign: 'left',
    fontFamily: fontName.Nunito_Regular,
    fontWeight: '700',
    color: colorName.bgPurpleColor,
    fontSize: fontSize.font_2_3,
  },

  // ========== row View  Style ==========
  rowlineViewStyle: {
    width: screenWidth,
    height: 1,
    backgroundColor: colorName.greyColorBB,
  },

  // ========== cancel View  Style ==========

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

  // ========== division View  Style ==========

  devideViewStyle: {
    flexDirection: 'row',
    width: '100%',
    height: '75%',
  },

  // ========== division left View  Style ==========

  leftFilterTitleViewStyle: {
    width: '40%',
    height: '100%',
  },

  btnActiveTitleStyle: {
    width: '100%',
    height: screenWidth / 7.5,
    justifyContent: 'center',
    // alignItems: 'center',
    paddingLeft: '8%',
    backgroundColor: colorName.greyColorBB1,
  },

  btnActiveTextStyle: {
    fontFamily: fontName.Nunito_SemiBold,

    color: colorName.bgPurpleColor,
    fontSize: fontSize.font_2_0,
  },

  // ========== division right View  Style ==========

  rightFilterListViewStyle: {
    flexDirection: 'row',
    width: '60%',
    height: '100%',
  },

  lineViewStyle: {
    width: 1,
    height: '100%',
    backgroundColor: colorName.greyColorBB,
  },

  // ========== language ui View  Style ==========
  // language main view style
  langMainViewStyle: {
    alignItems: 'center',
    width: '100%',
    paddingHorizontal: '6%',
  },

  btnRadioViewStyle: {
    flexDirection: 'row',
    width: '100%',
    height: screenWidth / 10,
    alignItems: 'center',
  },
  radioViewStyle: {
    width: 20,
    height: 20,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 10,
    borderWidth: 2,
  },
  radioFillViewStyle: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: colorName.yellowColor,
  },

  radioTitleTextStyle: {
    marginLeft: '3%',
    fontFamily: fontName.Nunito_Regular,
    fontWeight: '700',
    color: colorName.bgPurpleColor,
    fontSize: fontSize.font_1_8,
  },

  // ========== btn apply View  Style ==========

  btnApplyViewStyle: {
    width: '100%',
    height: screenWidth / 6.5,
    justifyContent: 'center',
    alignItems: 'flex-end',
    paddingHorizontal: '5%',
  },
  btnApplyTouchableStyle: {
    width: '56%',
    height: screenWidth / 8.5,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8,
    backgroundColor: colorName.bgPurpleColor,
  },

  btnApplyTextStyle: {
    textAlign: 'center',
    fontFamily: fontName.Nunito_Regular,
    fontWeight: '700',
    color: colorName.whiteColor,
    fontSize: fontSize.font_2_2,
  },
});

export default styles;
