import { StyleSheet, Dimensions, Platform } from 'react-native';
import { fontSize, fontName, sizeMmatters, colorName } from '../../../theme';

const screenWidth = Dimensions.get('screen').width;
const screenHeight = Dimensions.get('screen').height;

const styles = StyleSheet.create({
  // ========== Main View  Style ==========

  upStateMainViewStyle: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colorName.blackRgbaColor3,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },

  // update State  ui view Style
  upStateUiViewStyle: {
    width: '65%',
    height: '20%',
    // justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colorName.whiteColor,
    borderRadius: 20,
    paddingHorizontal: '3%',
    paddingTop: '2%',
  },

  // description row view Style
  upDesRowViewStyle: {
    width: '100%',
    marginTop: '3%',
  },

  // Update description text Style
  upDesTextStyle: {
    marginTop: '5%',
    textAlign: 'center',
    fontFamily: fontName.Nunito_SemiBold,
    fontWeight: '400',
    color: colorName.bgPurpleColor,
    fontSize: fontSize.font_1_8,
  },

  // ========== btn View  Style ==========

  btnUpdateViewStyle: {
    width: '90%',
    height: screenWidth / 15,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: '5%',
    position: 'absolute',
    bottom: '12%',
  },
  btnUpdateTouchableStyle: {
    width: '100%',
    height: screenWidth / 10,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8,
    backgroundColor: colorName.bgPurpleColor,
  },

  btnUpdateTextStyle: {
    textAlign: 'center',
    fontFamily: fontName.Nunito_Regular,
    fontWeight: '700',
    color: colorName.whiteColor,
    fontSize: fontSize.font_2_2,
  },
});

export default styles;
