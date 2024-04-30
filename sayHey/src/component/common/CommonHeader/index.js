import React, { useState, useEffect } from 'react';
import {
  View,
  StyleSheet,
  Image,
  TouchableOpacity,
  Dimensions,
  Text,
} from 'react-native';

import { colorName, logo } from '../../../theme';

const screenWidth = Dimensions.get('screen').width;
const screenHeight = Dimensions.get('screen').height;

const CommonHeader = props => {
  //  const {} = props;

  return (
    <View style={styles.headerViewStyle}>
      <View style={styles.emptyViewStyle} />
      <View style={styles.imgLogoViewStyle}>
        <Image
          source={logo.lgWhiteSayhey}
          style={styles.imgLogoStyle}
          resizeMode="contain"></Image>
      </View>
      <View style={styles.emptyViewStyle} />
    </View>
  );
};

export default CommonHeader;

const styles = StyleSheet.create({
  // ========== community & Menu Header VIEW STYLE ==========

  emptyViewStyle: {
    flexDirection: 'row',
    width: screenWidth / 10,
    height: screenWidth / 10,
  },

  // community & Menu Header VIEW
  headerViewStyle: {
    flexDirection: 'row',
    width: '100%',
    height: '9%',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  // ========== Logo STYLE ==========

  // img community & Menu Header logo view style
  imgLogoViewStyle: {
    width: screenWidth / 3.5,
    height: '100%',
  },

  // img community & Menu Header logo  style
  imgLogoStyle: {
    width: '100%',
    height: '100%',
  },
});
