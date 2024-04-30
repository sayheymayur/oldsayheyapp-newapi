import { StyleSheet, Dimensions, Platform } from 'react-native';
const { width, height } = Dimensions.get('window');
const screenWidth = Dimensions.get('screen').width;
const screenHeight = Dimensions.get('screen').height;

import { fontSize, colorName, fontName } from '../../theme';
const styles = StyleSheet.create({
  // Main view Style
  mainViewStyle: {
    width: screenWidth,
    height: '100%',
    backgroundColor: '#2E1730',
  },

  // ========== Header View Style ==========

  // header main View Style
  headerViewMainStyle: {
    width: '100%',
    height: Platform.OS == 'ios' ? '12%' : '6%',
    paddingHorizontal: '4%',
  },

  // header View Style
  headerViewStyle: {
    flexDirection: 'row',
    //  justifyContent:'center',
    alignItems: 'center',
    width: '100%',
    height: '100%',
    paddingTop: Platform.OS == 'ios' ? '10%' : 0,
  },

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

  // header Title Style
  titleTextStyle: {
    textAlign: 'left',
    fontSize: 20,
    fontFamily: 'Nunito-SemiBold',
    fontWeight: 'bold',
    color: '#fff',
  },

  // ========== UI View Style ==========

  uiViewStyle: {
    width: screenWidth,
    height: '100%',
    backgroundColor: '#F3F3F3',
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    paddingHorizontal: '4%',
  },

  // ============ Wallet Style ============

  // wallet ui view style
  walletUIViewStyle: {
    width: '100%',
    height: '100%',
    alignItems: 'center',

    borderTopRightRadius: 30,
    borderTopLeftRadius: 30,
  },

  // wallet  view style
  walletViewStyle: {
    flexDirection: 'row',
    width: '100%',
    height: screenWidth / 3.7,
    alignItems: 'center',
    marginTop: '4%',
    backgroundColor: '#2E1730',
    borderRadius: 10,
    overflow: 'hidden',
    paddingRight: '8%',
  },

  // wallet text View style
  walletTextViewStyle: {
    flex: 1,
    height: screenWidth / 3.5,
    justifyContent: 'space-between',
    // padding: "2%",
    paddingVertical: '3%',
    paddingLeft: '3%',
  },

  // wallet text style
  walletTextStyle: {
    textAlign: 'left',
    fontFamily: 'Nunito-SemiBold',
    fontWeight: '700',
    fontSize: 16,
    color: 'white',
  },

  // ic wallet style
  icWalletStyle: {
    width: 40,
    height: 40,
    overflow: 'hidden',
    tintColor: '#F5B700',
  },

  // ========== TextInput View Style ==========

  titleViewStyle: {
    width: '100%',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'flex-start',
    // marginTop: '3%',
    marginBottom: '2%',
    borderRadius: 8,
    backgroundColor: 'white',
    paddingHorizontal: '3%',
    paddingVertical: '3%',
  },

  addMoneytitleTextStyle: {
    textAlign: 'left',
    fontFamily: 'Nunito-SemiBold',
    fontWeight: '700',
    fontSize: 16,
    color: '#2E1730',
    marginTop: '2%',
  },

  rupeeSymbolTextStyle: {
    textAlign: 'left',
    fontFamily: 'Nunito-Regular',
    fontWeight: '600',
    fontSize: 20,
    color: '#616161',
  },

  textInputViewStyle: {
    flexDirection: 'row',
    width: '100%',
    height: screenWidth / 8,
    alignItems: 'center',
    borderRadius: 8,
    borderWidth: 0,
    backgroundColor: '#F3F3F3',
    paddingHorizontal: '3%',
    marginTop: '3%',
  },

  titleTextInputStyle: {
    flex: 1,
    fontFamily: 'Nunito-Regular',
    fontSize: 20,
    fontWeight: '600',
    color: '#616161',
    backgroundColor: 'transparent',
    borderRadius: 8,
    paddingHorizontal: '2%',
  },

  // ========== Additional Bonus View Style ==========

  additionalViewStyle: {
    flexDirection: 'row',
    width: '100%',
    height: screenWidth / 7,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8,
    backgroundColor: colorName.lightYellow,
    paddingHorizontal: '3%',
  },
  addiTextStyle: {
    flex: 1,
    textAlign: 'left',
    fontFamily: fontName.Nunito_SemiBold,
    fontSize: fontSize.font_1_9,
    color: colorName.bgPurpleColor,
    paddingHorizontal: '3%',
  },

  imgCongratulationsStyle: {
    width: screenWidth / 12,
    height: screenWidth / 12,
  },

  // ==========  amount View Style ==========

  amountViewStyle: {
    flexDirection: 'row',
    width: '100%',
    height: screenWidth / 7,
    alignItems: 'center',
    borderRadius: 8,
    borderWidth: 0,
    marginTop: '3%',
  },

  btnAmountStyle: {
    flexDirection: 'row',
    height: '80%',
    alignItems: 'center',
    borderRadius: 10,
    borderWidth: 0,
    paddingHorizontal: '5%',
    backgroundColor: '#F3F3F3',
  },

  amountTextStyle: {
    textAlign: 'center',
    fontSize: 18,
    fontFamily: 'Nunito-Regular',
    fontWeight: '600',
    color: '#616161',
  },

  // ========== button View Style ==========

  btnViewStyle: {
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: '4%',
  },

  //btn Add Money Style
  btnAddStyle: {
    flexDirection: 'row',
    width: '100%',
    height: screenWidth / 8,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#2E1730',
    borderRadius: 10,
  },

  //btn Add Money text Style
  btnAddTextStyle: {
    textAlign: 'center',
    fontSize: 18,
    fontFamily: 'Nunito-Regular',
    fontWeight: '600',
    color: 'white',
  },

  // ========== Flatlist View  Style ==========

  // flatlist Style view
  flViewStyle: {
    //    flex: 1,
    //  height: Platform.OS == 'ios' ? '40%' : '40%',
    height: '40%',
    width: '100%',
    // paddingBottom: '18%',
    marginTop: '3%',
    backgroundColor: 'white',
    borderRadius: 10,
  },

  //=============== wallet history View Style ===============

  //===============  fl ui View Style ===============

  // flatlist Style view
  flViewStyle: {
    flex: 1,
    paddingBottom: Platform.OS == 'ios' ? '30%' : '15%',
    paddingTop: '3%',
    // paddingHorizontal: '3%',
  },

  // listner  Fl View Style
  flMainViewStyle: {
    width: '100%',
    justifyContent: 'center',
    //  alignItems: 'center',
    borderRadius: 10,
    marginTop: '1%',
    paddingHorizontal: '1%',
    paddingVertical: '3%',
    backgroundColor: colorName.whiteColor,
  },

  // img userProfile Style
  imgUserStyle: {
    width: screenWidth / 7,
    height: screenWidth / 7,
    borderRadius: screenWidth / 7,
    overflow: 'hidden',
  },

  // Active Visibility view style
  activeViewStyle: {
    width: screenWidth / 25,
    height: screenWidth / 25,
    borderRadius: screenWidth / 25,
    backgroundColor: colorName.successGreenColor,
    position: 'absolute',
    bottom: 0,
    right: 5,
  },

  // userName &  view Style
  userNameViewStyle: {
    flex: 1,
    paddingHorizontal: '3%',
  },

  icBlueTickStyle: {
    width: screenWidth / 25,
    height: screenWidth / 25,
    overflow: 'hidden',
  },

  // userName Text Style
  userNameTextStyle: {
    fontFamily: fontName.Nunito_Regular,
    fontWeight: '700',
    color: colorName.bgPurpleColor,
    fontSize: fontSize.font_2_2,
    paddingRight: '3%',
  },

  //date time Text Style
  dateTimeTextStyle: {
    fontFamily: fontName.Nunito_Regular,
    fontWeight: '600',
    color: colorName.greyColor61,
    fontSize: fontSize.font_1_6,
  },

  //=============== help View Style ===============
  helpTouchableStyle: {
    flexDirection: 'row',
    width: '20%',
    height: screenWidth / 12,
    borderRadius: screenWidth / 12,
    justifyContent: 'space-evenly',
    alignItems: 'center',
  },

  icHelpStyle: {
    width: screenWidth / 22,
    height: screenWidth / 22,
    overflow: 'hidden',
  },

  helpTextStyle: {
    fontFamily: fontName.Nunito_Regular,
    fontWeight: '700',
    color: colorName.bgPurpleColor,
    fontSize: fontSize.font_1_8,
  },

  //=============== view Chat & book View Style ===============

  borderViewStyle: {
    width: '100%',
    height: 1,
    backgroundColor: colorName.activeBtmColor,
    marginTop: '3%',
  },

  btnBookRowViewStyle: {
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'space-between',
    marginTop: '1%',
  },

  btnBookTouchableStyle: {
    flexDirection: 'row',
    width: '33%',

    height: screenWidth / 11,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 2,
    borderWidth: 0.2,
    borderColor: colorName.bgPurpleColor,
    overflow: 'hidden',
  },

  debitAmountStyle: {
    fontFamily: fontName.Nunito_Bold,
    fontWeight: '700',
    color: colorName.errorColor,
    fontSize: fontSize.font_2_0,
  },
  creditAmountStyle: {
    fontFamily: fontName.Nunito_Bold,
    fontWeight: '700',
    color: colorName.successGreenColor,
    fontSize: fontSize.font_2_0,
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
});

export default styles;
