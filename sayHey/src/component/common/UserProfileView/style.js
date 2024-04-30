import { StyleSheet, Dimensions, Platform } from 'react-native';
import { fontSize, fontName, sizeMmatters, colorName } from '../../../theme';

const screenWidth = Dimensions.get('screen').width;
const screenHeight = Dimensions.get('screen').height;

const styles = StyleSheet.create({
  // ========== Main View  Style ==========

  profileMainViewStyle: {
    width: '100%',
    height: '100%',
    // justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colorName.blackRgbaColor3,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,

    position: 'absolute',
    bottom: 0,
  },

  // profile  ui view Style
  profileUiViewStyle: {
    width: '100%',
    height: '50%',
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
  // description row view Style
  desRowViewStyle: {
    width: '100%',
    marginTop: '3%',
  },
  // description text Style
  desTextStyle: {
    fontFamily: fontName.Nunito_Regular,
    fontWeight: '400',
    color: colorName.bgPurpleColor,
    fontSize: fontSize.font_1_6,
  },

  // ========== Wallet  View  Style ==========

  warningViewStyle: {
    width: '100%',
  },
  warningTextStyle: {
    fontFamily: fontName.Nunito_Regular,
    fontWeight: '400',
    color: colorName.errorColor,
    fontSize: fontSize.font_2_0,
  },

  rechargeTextStyle: {
    fontFamily: fontName.Nunito_Bold,
    color: colorName.bgPurpleColor,
    fontSize: fontSize.font_2_0,
  },
  tipsTextStyle: {
    fontFamily: fontName.Nunito_Regular,
    color: colorName.greyColor8B,
    fontSize: fontSize.font_1_8,
  },

  // ========== rupees button  View  Style ==========
  btnViewStyle: {
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'space-between',
  },
  btnTouchableStyle: {
    width: screenWidth / 5,
    height: screenWidth / 12,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 0.5,
    borderColor: colorName.greyColor8B,
    borderRadius: 8,
  },
  btnSelectTouchableStyle: {
    width: screenWidth / 5,
    height: screenWidth / 12,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: colorName.successGreenColor,
    borderRadius: 8,
  },

  rsTextStyle: {
    fontFamily: fontName.Nunito_Bold,
    color: colorName.bgPurpleColor,
    fontSize: fontSize.font_2_0,
  },

  // ========== Button VIEW STYLE ==========
  btnAddMoneyViewStyle: {
    alignItems: 'center',
    position: 'absolute',
    bottom: '3%',
  },
});

export default styles;
