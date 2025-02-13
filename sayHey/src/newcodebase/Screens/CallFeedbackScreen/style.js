import { StyleSheet, Dimensions, Platform } from 'react-native';
import { colorName, fontName, fontSize } from '../../../theme';

const screenWidth = Dimensions.get('screen').width;
const screenHeight = Dimensions.get('screen').height;

// ========== used for screen name ==========
// FeedbackScreen

const styles = StyleSheet.create({
  // ========== UI View Style ==========

  uiViewStyle: {
    flex: 1,
    width: screenWidth,
    height: '100%',
    backgroundColor: colorName.whiteColor,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    paddingHorizontal: '5%',
    alignItems: 'center',
  },

  // ========== profile View Style ==========
  profileViewStyle: {
    flexDirection: 'row',
    width: '100%',
    marginTop: '5%',
  },

  // img userProfile Style
  imgUserStyle: {
    width: screenWidth / 3.5,
    height: screenWidth / 3.5,
    borderRadius: screenWidth / 3.5,
    overflow: 'hidden',
  },

  userNameTextStyle: {
    textAlign: 'left',
    fontFamily: fontName.Nunito_SemiBold,
    fontWeight: '700',
    color: colorName.bgPurpleColor,
    backgroundColor: 'transparent',
    fontSize: fontSize.font_2_5,
    marginLeft: '2%',
    marginTop: '2%',
  },

  // ========== star View Style ==========
  starViewStyle: {
    flexDirection: 'row',
    width: '100%',
    marginTop: '10%',
    justifyContent: 'space-evenly',
  },

  icStarStyle: {
    width: screenWidth / 12,
    height: screenWidth / 12,
    overflow: 'hidden',
  },

  // ========== TextInput View Style ==========

  textInputViewStyle: {
    width: '100%',
    height: screenWidth / 7,
    flexDirection: 'row',

    borderRadius: 8,
    borderWidth: 0,
    backgroundColor: colorName.greyColorF3,
    paddingHorizontal: '3%',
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

  // ========== button SKIP View Style ==========
  btnSkipViewStyle: {
    width: '100%',
    justifyContent: 'center',
    alignItems: 'flex-end',
    marginTop: '5%',
  },

  btnSkipTuchableStyle: {
    width: '30%',
    height: screenWidth / 10,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colorName.bgPurpleColor,
    backgroundColor: colorName.whiteColor,
  },
  // button  skip text Style
  btnSkipTextStyle: {
    textAlign: 'center',
    fontFamily: fontName.Nunito_SemiBold,
    color: colorName.bgPurpleColor,
    fontSize: fontSize.font_2_4,
  },

  // ========== button View Style ==========

  btnViewStyle: {
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    bottom: '3%',
  },
});

export default styles;
