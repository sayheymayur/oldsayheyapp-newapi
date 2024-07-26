import React, { useState, useEffect } from 'react';
import {
  View,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  Text,
} from 'react-native';

import { fontSize, fontName, colorName } from '../../../theme';

const screenWidth = Dimensions.get('screen').width;
const screenHeight = Dimensions.get('screen').height;

const LrCustomButton = props => {
  const { Onclick, title } = props;

  return (
    <View style={styles.btnViewStyle}>
      <TouchableOpacity
        style={styles.btnTouchableStyle}
        onPress={() => Onclick()}>
        <Text style={styles.btnTextStyle}>{title}</Text>
      </TouchableOpacity>
    </View>
  );
};

export default LrCustomButton;

const styles = StyleSheet.create({
  // ========== Button VIEW STYLE ==========
  // button View Style
  btnViewStyle: {
    flexDirection: 'row',
    width: '100%',
    height: screenWidth / 8.5,
    justifyContent: 'space-between',
    alignItems: 'center',
    borderRadius: 30,
    margin: 3,
    // marginTop: "2%",
    // paddingHorizontal: "3%",
  },

  // button Touchable Style
  btnTouchableStyle: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 10,
    overflow: 'hidden',
    backgroundColor: colorName.yellowColor,
  },

  // button text Style
  btnTextStyle: {
    textAlign: 'center',
    fontFamily: fontName.Nunito_Regular,
    fontWeight: '700',
    color: colorName.whiteColor,
    fontSize: fontSize.font_2_2,
  },
});
