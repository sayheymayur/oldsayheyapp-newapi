import { StyleSheet, Dimensions, Platform } from 'react-native';
import { fontSize, fontName, sizeMmatters, colorName } from '../../theme';

const screenWidth = Dimensions.get('screen').width;
const screenHeight = Dimensions.get('screen').height;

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
  },

  //===============  fl ui View Style ===============

  //flatlist empty view
  emptyViewStyle: {
    height: screenWidth,
    justifyContent: 'flex-end',
    alignItems: 'center',
    bottom: 20,
  },
  //no data available text style
  noDataTextStyle: {
    fontSize: 20,
    fontFamily: fontName.Nunito_SemiBold,
    color: colorName.blackColor,
  },

  // flatlist Style view
  flViewStyle: {
    flex: 1,
    paddingBottom: Platform.OS == 'ios' ? '30%' : '12%',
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
    // width: '33%',
    width: '100%',
    height: screenWidth / 11,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 2,
    borderWidth: 0.2,
    borderColor: colorName.bgPurpleColor,
    overflow: 'hidden',
  },

  helpTextStyle: {
    fontFamily: fontName.Nunito_Regular,
    fontWeight: '700',
    color: colorName.bgPurpleColor,
    fontSize: fontSize.font_1_6,
  },
});

export default styles;
