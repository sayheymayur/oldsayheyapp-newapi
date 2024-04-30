import { StyleSheet, Dimensions, Platform } from 'react-native';
import { fontSize, fontName, sizeMmatters, colorName } from '../../../theme';

const screenWidth = Dimensions.get('screen').width;
const screenHeight = Dimensions.get('screen').height;

const styles = StyleSheet.create({
  // ========== Main View  Style ==========

  // ========== Main View  Style ==========

  profileMainViewStyle: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colorName.blackRgbaColor3,
  },

  // profile  ui view Style
  profileUiViewStyle: {
    width: '100%',
    height: '25%',
    // justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colorName.whiteColor,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,

    paddingHorizontal: '3%',
    paddingTop: '2%',
    position: 'absolute',
    bottom: 0,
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

  // details row view Style
  desViewStyle: {
    width: '100%',
    marginTop: '3%',
  },

  rowViewStyle: {
    flexDirection: 'row',
  },

  // title text Style
  titleTextStyle: {
    textAlign: 'center',
    fontFamily: fontName.Nunito_Regular,
    fontWeight: '600',
    color: colorName.greyColor8B,
    fontSize: fontSize.font_2_0,
  },

  // value text Style
  valueTextStyle: {
    width: '85%',

    fontFamily: fontName.Nunito_Regular,
    fontWeight: '600',
    color: colorName.bgPurpleColor,
    fontSize: fontSize.font_2_0,
  },
});

export default styles;
