import { StyleSheet, Dimensions, Platform } from 'react-native';
import { fontSize, fontName, sizeMmatters, colorName } from '../../theme';

const screenWidth = Dimensions.get('screen').width;
const screenHeight = Dimensions.get('screen').height;

const styles = StyleSheet.create({
  // ========== Header VIEW STYLE ==========

  // profile Main view Style
  profileMainViewStyle: {
    width: '100%',
    height: '100%',
    alignItems: 'center',
    paddingHorizontal: '3%',
    paddingTop: '2%',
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

  // ========== coupon view style ==========

  // title  view style
  titleViewStyle: {
    width: '100%',
    justifyContent: 'center',
    marginTop: '5%',
  },

  // ========== amount view style ==========

  // amount Details View style
  amountDetailsViewStyle: {
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colorName.greyColorF3,
    paddingHorizontal: '3%',
    borderRadius: 8,
    paddingVertical: '2%',
    marginTop: '2%',
  },

  // amount Row Style
  amountRowViewStyle: {
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'space-between',
    paddingVertical: '2%',
  },

  // subtotal text style
  subTotalTextStyle: {
    fontFamily: fontName.Nunito_Regular,
    fontWeight: '700',
    color: colorName.blackColor,
    fontSize: fontSize.font_2_2,
  },

  // border View style
  borderViewStyle: {
    flexDirection: 'row',
    width: '100%',
    height: 2,
    borderWidth: 1,
    borderRadius: 1,
    borderStyle: 'dotted',
    borderColor: colorName.greyColor8B,
  },

  // gst text style
  gstTextStyle: {
    fontFamily: fontName.Nunito_Regular,
    fontWeight: '700',
    color: colorName.blackColor,
    fontSize: fontSize.font_1_8,
  },

  // ========== apply Btn view style ==========

  // apply button touchable style
  btnApplyTouchableStyle: {
    width: screenWidth / 8,
    height: screenWidth / 9,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 6,
  },

  // apply button text style
  btnApplyTextStyle: {
    fontFamily: fontName.Nunito_Regular,
    fontWeight: '700',
    color: colorName.bgPurpleColor,
    fontSize: fontSize.font_1_7,
  },

  // ========== payment Btn view style ==========

  // button pay view style
  btnPayViewStyle: {
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'center',
    position: 'absolute',
    bottom: '2%',
  },
});

export default styles;
