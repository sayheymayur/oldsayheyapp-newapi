import React, { useState, useEffect } from 'react';
import {
  View,
  StyleSheet,
  Image,
  TouchableOpacity,
  Dimensions,
  Text,
} from 'react-native';

import {
  fontSize,
  fontName,
  sizeMmatters,
  colorName,
  icons,
} from '../../theme';

const screenWidth = Dimensions.get('screen').width;
const screenHeight = Dimensions.get('screen').height;

const LrHeaderSignIn = props => {
  const { onClick, icBack, title } = props;

  return (
    <View style={styles.headerViewStyle}>
      <TouchableOpacity
        style={styles.headerTouchableStyle}
        onPress={() => onClick()}>
        <Image
          source={props.icBack}
          resizeMode="contain"
          style={styles.icBackStyle}
        />
      </TouchableOpacity>

      <Text style={styles.headerTitleTextStyle}>{title}</Text>

      {icBack !== null ? (
        <TouchableOpacity
          style={styles.headerTouchableStyle}
          // onPress={() => props.navigation.goBack()}
        >
          {/* <Image source={} 
                resizeMode="contain"
                    style={styles.imgBackStyle} /> */}
        </TouchableOpacity>
      ) : null}
    </View>
  );
};

export default LrHeaderSignIn;

const styles = StyleSheet.create({
  // header view Style
  headerViewStyle: {
    flexDirection: 'row',
    width: '100%',
    height: '7%',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: '3%',
    // paddingBottom: '3%',
  },

  // header touchable style
  headerTouchableStyle: {
    width: '8%',
    height: '50%',
    // paddingHorizontal: "5%",
    justifyContent: 'center',
    alignItems: 'flex-start',
    borderRadius: 4,
  },

  // header Title Text Style
  headerTitleTextStyle: {
    textAlignVertical: 'center',
    height: '50%',
    flex: 1,
    fontFamily: fontName.Nunito_Bold,
    fontSize: fontSize.font_2_4,
    color: colorName.whiteColor,
  },

  // header icon menu style
  icBackStyle: {
    width: sizeMmatters.size18,
    height: sizeMmatters.size18,
    tintColor: colorName.whiteColor,
  },
});
