import { StyleSheet, Dimensions, Platform } from 'react-native';
import { fontSize, fontName, sizeMmatters, colorName } from '../theme';

const screenWidth = Dimensions.get('screen').width;
const screenHeight = Dimensions.get('screen').height;

const LrCommonStyle = StyleSheet.create({
  //===============  Main view UI Style ===============
  // Main view Style
  mainViewStyle: {
    width: '100%',
    height: '100%',
    alignItems: 'center',
    backgroundColor: colorName.bgPurpleColor,
  },

  //=============== header view Style ===============

  // header view Style
  headerViewStyle: {
    flexDirection: 'row',
    width: '100%',
    height: '8%',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: '3%',
  },

  //===============  Round UI Style ===============

  //  UI view Style
  uIViewStyle: {
    justifyContent: 'space-between',
  },

  // Round UI view Style
  roundUIViewStyle: {
    flex: 1,
    width: '100%',
    // height: '92%',
    alignItems: 'center',
    backgroundColor: colorName.whiteColor,
    borderTopRightRadius: 30,
    borderTopLeftRadius: 30,
  },

  //=============== Title Text UI Style ===============

  // title view Style
  titleViewStyle: {
    width: '100%',
    paddingHorizontal: '3%',
    paddingVertical: '3%',
  },

  // Title Style
  titleTextStyle: {
    fontFamily: fontName.Nunito_Regular,
    fontWeight: 'bold',
    color: colorName.whiteColor,
    fontSize: fontSize.font_2_8,
  },

  // small Title Style
  smallTitleTextStyle: {
    paddingTop: '1%',
    // textAlign: 'center',
    fontWeight: '500',
    fontFamily: fontName.Nunito_Regular,
    color: colorName.whiteColor,
    fontSize: fontSize.font_1_8,
  },

  // ========== Error image VIEW STYLE ==========

  // Error text view style
  errorViewStyle: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'flex-start',
    paddingHorizontal: '1%',
    paddingVertical: 5,
  },

  // Error Text Style
  errorTextStyle: {
    width: '100%',
    textAlign: 'left',
    justifyContent: 'flex-start',
    alignItems: 'flex-start',
    fontSize: fontSize.font_1_5,
    color: colorName.errorColor,
    fontFamily: fontName.Nunito_SemiBold,
  },

  // ========== Button VIEW STYLE ==========

  // button View Style
  btnViewStyle: {
    paddingHorizontal: '3%',
    marginTop: '3%',
  },

  // ========== Bottom VIEW STYLE ==========

  // SharePost Screen

  // bottom View Style
  bottomViewStyle: {
    width: '100%',
    paddingHorizontal: '5%',
    paddingTop: '5%',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,

    paddingBottom: Platform.OS == 'ios' ? '5%' : '5%',
    position: 'absolute',
    bottom: 0,
    backgroundColor: colorName.bgPurpleColor,
  },

  // Bottom Submit btn  Style
  btnBottomViewStyle: {
    marginTop: '5%',
  },
});

export default LrCommonStyle;
