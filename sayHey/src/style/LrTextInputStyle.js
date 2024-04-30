import { StyleSheet, Dimensions } from 'react-native';
import { fontSize, fontName, colorName } from '../theme';

const screenWidth = Dimensions.get('screen').width;
const screenHeight = Dimensions.get('screen').height;

const LrTextInputStyle = StyleSheet.create({
  //=============== user Details UI Style ===============

  // user Main View Style
  userMainViewStyle: {
    width: '100%',
    justifyContent: 'flex-start',
    paddingHorizontal: '3%',
    marginTop: '5%',
  },

  // user details UI View Style
  useNameUIViewStyle: {
    flexDirection: 'row',
    width: '100%',
    height: screenWidth / 8,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colorName.greyColorF3,
    paddingHorizontal: '3%',
    borderRadius: 10,
  },

  // user Text input style
  userInputStyle: {
    flex: 1,
    textAlignVertical: 'center',
    height: '100%',
    borderRadius: 4,
    fontFamily: fontName.Nunito_Bold,
    color: colorName.blackColor12,
    fontSize: fontSize.font_2_0,
  },
});

export default LrTextInputStyle;
