import { StyleSheet, Dimensions, Platform } from 'react-native';
import { fontSize, fontName, sizeMmatters, colorName } from '../../../theme';

const screenWidth = Dimensions.get('screen').width;
const screenHeight = Dimensions.get('screen').height;

const VoiceCallViewStyle = StyleSheet.create({
  //===============  Main view UI Style ===============
  // Main view Style
  mainViewStyle: {
    width: '100%',
    height: '100%',
    alignItems: 'center',
    backgroundColor: colorName.bgPurpleColor,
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

  // ========== Header VIEW STYLE ==========

  // header Touchable Style
  btnBackTouchableStyle: {
    width: screenWidth / 12,
    height: screenWidth / 8,
    justifyContent: 'center',
    alignItems: 'flex-start',
  },

  // header back img Style
  backImgStyle: {
    width: 20,
    height: 20,
  },

  headerViewStyle: {
    width: '100%',
    height: '10%',
    // justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: '3%',
    flexDirection: 'row',
  },

  headerTextStyle: {
    textAlign: 'left',
    fontFamily: fontName.Nunito_Regular,
    fontWeight: '700',
    color: colorName.whiteColor,
    fontSize: fontSize.font_2_6,
  },

  // ========== Listner Details VIEW STYLE ==========

  imgViewStyle: {
    width: screenWidth / 2.3,
    height: screenWidth / 2.3,
    borderRadius: screenWidth / 2.3,
    overflow: 'hidden',
    marginTop: '5%',
  },

  imgStyle: {
    width: '100%',
    height: '100%',
    borderRadius: screenWidth / 2,
    overflow: 'hidden',
  },

  detailsViewStyle: {
    width: '100%',
    marginTop: '2%',
  },

  nameTextStyle: {
    textAlign: 'left',
    fontFamily: fontName.Nunito_Regular,
    fontWeight: '700',
    color: colorName.bgPurpleColor,
    fontSize: fontSize.font_2_6,
  },
  langTextStyle: {
    textAlign: 'left',
    fontFamily: fontName.Nunito_Regular,
    fontWeight: '400',
    color: colorName.bgPurpleColor,
    fontSize: fontSize.font_2_0,
  },

  // ========== Button VIEW STYLE ==========
  btnViewStyle: {
    alignItems: 'center',
    position: 'absolute',
    bottom: '3%',
  },

  // ========== Rating star VIEW STYLE ==========

  starViewStyle: {
    width: '35%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: '3%',
  },

  icStarStyle: {
    width: screenWidth / 20,
    height: screenWidth / 20,
    overflow: 'hidden',
  },
});

export default VoiceCallViewStyle;
