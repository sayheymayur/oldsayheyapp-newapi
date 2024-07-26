import { StyleSheet, Dimensions, Platform } from 'react-native';
import { fontSize, fontName, sizeMmatters, colorName } from '../../theme';

const screenWidth = Dimensions.get('screen').width;
const screenHeight = Dimensions.get('screen').height;

const styles = StyleSheet.create({
  // ========== Header VIEW STYLE ==========

  // header Touchable Style
  btnBackTouchableStyle: {
    flexDirection: 'row',
    width: screenWidth / 12,
    height: screenWidth / 8,
    justifyContent: 'center',
    alignItems: 'center',
  },

  // header back img Style
  backImgStyle: {
    width: 20,
    height: 20,
  },

  headerViewStyle: {
    width: '100%',
    height: '9%',
    // justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: '3%',
    flexDirection: 'row',
  },

  headerTextStyle: {
    flex: 1,
    textAlign: 'left',
    fontFamily: fontName.Nunito_Regular,
    fontWeight: '700',
    color: colorName.whiteColor,
    fontSize: fontSize.font_2_6,
  },

  // ========== wallet VIEW STYLE ==========
  // wallet Style
  walletViewStyle: {
    flexDirection: 'row',

    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },

  walletText: {
    fontSize: 16,
    fontFamily: fontName.Nunito_SemiBold,
    textAlign: 'center',
    marginLeft: -5,
    color: 'white',
  },

  // ========== Button Tab STYLE ==========

  btnTabMainViewStyle: {
    width: '100%',
    justifyContent: 'center',
    paddingHorizontal: '3%',
    marginTop: '3%',
  },

  btnTabRowViewStyle: {
    flexDirection: 'row',
    width: '100%',
    height: screenWidth / 8,
    // justifyContent: "center",
    backgroundColor: colorName.bgTabColor,
    borderRadius: screenWidth / 8,
  },

  btnActiveTabStyle: {
    flexDirection: 'row',
    width: '50%',
    height: screenWidth / 8,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colorName.bgPurpleColor,
    borderRadius: screenWidth / 8,
  },
  btnInActiveTabStyle: {
    flexDirection: 'row',
    width: '50%',
    height: screenWidth / 8,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'transparent',
    borderRadius: screenWidth / 8,
  },

  icTabStyle: {
    width: screenWidth / 22,
    height: screenWidth / 22,
    marginHorizontal: '2%',
  },

  tabTextStyle: {
    textAlign: 'center',
    fontFamily: fontName.Nunito_Bold,
    fontWeight: 'bold',
    color: colorName.whiteColor,
    fontSize: fontSize.font_2_0,
  },
});

export default styles;
