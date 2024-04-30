import { StyleSheet, Dimensions, Platform } from 'react-native';
import { colorName, fontName, fontSize } from '../theme';
const { width, height } = Dimensions.get('window');
const screenWidth = Dimensions.get('screen').width;
const screenHeight = Dimensions.get('screen').height;

const FeedBackStyle = StyleSheet.create({
  // Main view Style
  mainViewStyle: {
    width: screenWidth,
    height: '100%',
    backgroundColor: colorName.bgPurpleColor,
  },

  // ========== Header View Style ==========

  // header main View Style
  headerViewMainStyle: {
    width: '100%',
    height: Platform.OS == 'ios' ? '12%' : '6%',
    paddingHorizontal: '5%',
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
    flex: 1,
    width: screenWidth,
    height: '100%',
    backgroundColor: 'white',
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    paddingHorizontal: '5%',
    alignItems: 'center',
  },

  // ========== content View Style ==========
  contentViewStyle: {
    width: '100%',
    paddingTop: '5%',
  },
  contentTextStyle: {
    textAlign: 'left',
    fontSize: fontSize.font_2_2,
    fontFamily: fontName.Nunito_SemiBold,
    fontWeight: '600',
    color: colorName.greyColor61,
  },

  // ========== TextInput View Style ==========

  titleViewStyle: {
    width: '100%',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'flex-start',
    marginTop: '5%',
    borderRadius: 8,
  },

  textInputViewStyle: {
    width: '100%',
    height: screenWidth / 7,
    flexDirection: 'row',

    borderRadius: 8,
    borderWidth: 0,
    backgroundColor: colorName.greyColorF3,
    paddingHorizontal: '3%',
    marginTop: '3%',
  },

  titleTextInputStyle: {
    fontFamily: fontName.Nunito_Regular,
    fontWeight: '600',
    color: colorName.blackColor,
    flex: 1,

    textAlign: 'left',
    backgroundColor: 'transparent',
    fontSize: fontSize.font_1_9,
  },

  categoryViewStyle: {
    flexDirection: 'row',
    width: '100%',
    height: screenWidth / 7,
    alignItems: 'center',
    borderRadius: 8,
    borderWidth: 0,
    backgroundColor: colorName.greyColorF3,
    paddingHorizontal: '3%',
    marginTop: '3%',
  },
  categoryTextStyle: {
    flex: 1,
    fontFamily: fontName.Nunito_Regular,
    fontWeight: '600',
    color: colorName.blackColor8A,
    textAlign: 'left',
    fontSize: fontSize.font_1_9,
  },
  // ========== button View Style ==========

  btnUploadViewStyle: {
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: '8%',
  },

  btnViewStyle: {
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    bottom: '3%',
  },
  //btn snapshot Style
  btnSnapShotStyle: {
    flexDirection: 'row',
    width: '65%',
    height: screenWidth / 8,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colorName.bgPurpleColor,
    borderRadius: 30,
  },

  icUploadStyle: {
    width: screenWidth / 12,
    height: screenWidth / 12,
  },
  btnSnapShotTextStyle: {
    textAlign: 'center',
    fontSize: fontSize.font_1_6,
    fontFamily: fontName.Nunito_Regular,
    fontWeight: '600',
    color: colorName.bgPurpleColor,
    paddingHorizontal: '2%',
  },

  //btn submit Style
  btnSubmitStyle: {
    flexDirection: 'row',
    width: '100%',
    height: screenWidth / 8,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colorName.yellowColor,
    borderRadius: 10,
  },

  btnSubmitTextStyle: {
    textAlign: 'center',
    fontSize: 18,
    fontFamily: fontName.Nunito_Regular,
    fontWeight: 'bold',

    color: colorName.whiteColor,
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

export default FeedBackStyle;
