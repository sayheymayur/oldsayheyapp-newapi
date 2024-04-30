import React, { useState, useEffect } from 'react';
import { View, Text, Image } from 'react-native';

//style
import styles from '../style';

import { commonText, icons, images } from '../../../theme';

const HelpEmptyUI = props => {
  return (
    <View style={styles.emptyViewStyle}>
      <Image
        source={images.imgEmptyHelp}
        resizeMode="contain"
        style={styles.imgEmptyStyle}
      />

      <View style={styles.emptyTextViewStyle}>
        <Text
          style={styles.emptyTextStyle}
          numberOfLines={2}
          ellipsizeMode="tail">
          {commonText.emptyHelpSupport}
        </Text>

        <View
          style={{
            width: '100%',
            alignItems: 'flex-end',
          }}>
          <Image
            source={icons.icRedArrow}
            resizeMode="contain"
            style={styles.icRedArrowStyle}
          />
        </View>
      </View>
    </View>
  );
};

export default HelpEmptyUI;
