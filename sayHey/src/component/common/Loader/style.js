import { StyleSheet, Dimensions, Platform } from 'react-native';
import { fontSize, fontName, sizeMmatters, colorName } from '../../../theme';

const screenWidth = Dimensions.get('screen').width;
const screenHeight = Dimensions.get('screen').height;

const styles = StyleSheet.create({
  // ========== Main View  Style ==========

  profileMainViewStyle: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colorName.blackRgbaColor3,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },

  // profile  ui view Style
  profileUiViewStyle: {
    width: screenWidth / 5,
    height: screenWidth / 5,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colorName.whiteColor,
    borderRadius: 12,

    paddingHorizontal: '3%',
  },
});

export default styles;
