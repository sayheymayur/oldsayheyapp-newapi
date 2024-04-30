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

  // ========== Add button View Style ==========

  btnAddViewStyle: {
    alignItems: 'center',
    position: 'absolute',
    bottom: Platform.OS == 'ios' ? '15%' : '10%',
    right: '5%',
  },

  btnAddStyle: {
    width: screenWidth / 7,
    height: screenWidth / 7,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: screenWidth / 7,
    backgroundColor: colorName.bgPurpleColor,
  },
  icAddStyle: {
    width: screenWidth / 16,
    height: screenWidth / 16,
    borderRadius: screenWidth / 16,
    overflow: 'hidden',
  },

  // ==========  empty View Style ==========

  emptyViewStyle: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  imgEmptyStyle: {
    width: '70%',
    height: screenWidth / 1.8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyTextViewStyle: {
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: '3%',
  },

  emptyTextStyle: {
    textAlign: 'center',
    fontFamily: fontName.Nunito_SemiBold,
    fontWeight: '600',
    color: colorName.bgPurpleColor,
    fontSize: fontSize.font_2_2,
  },

  icRedArrowStyle: {
    width: '80%',
    height: screenWidth / 2.5,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: '3%',
  },

  //===============  fl ui View Style ===============

  // flatlist Style view
  flViewStyle: {
    flex: 1,
    paddingBottom: Platform.OS == 'ios' ? '30%' : '15%',
    paddingTop: '3%',
    // paddingHorizontal: '3%',
  },

  // Fl View Style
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

  // ic help Style
  icHelpStyle: {
    width: screenWidth / 12,
    height: screenWidth / 12,
    borderRadius: screenWidth / 12,
    overflow: 'hidden',
  },

  // title name view Style
  titleNameViewStyle: {
    flex: 1,
    paddingHorizontal: '3%',
  },

  // title Text Style
  titleNameTextStyle: {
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

  //=============== Review View Style ===============
  reviewViewStyle: {
    flexDirection: 'row',
    width: '30%',
    height: screenWidth / 14,
    borderRadius: screenWidth / 14,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colorName.pinkColor,
  },

  reviewTextStyle: {
    fontFamily: fontName.Nunito_Regular,
    fontWeight: '700',
    color: colorName.whiteColor,
    fontSize: fontSize.font_1_6,
  },
});

export default styles;
