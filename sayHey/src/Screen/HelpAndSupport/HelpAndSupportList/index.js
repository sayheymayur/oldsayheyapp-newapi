import React, { useState, useEffect } from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import FastImage from 'react-native-fast-image';

//style
import styles from '../style';

import { colorName, commonText, icons, screenName } from '../../../theme';

const HelpAndSupportList = props => {
  const { historyData } = props;

  const navigation = useNavigation();

  const OnClickPay = () => {
    // navigation.navigate(screenName.PaymentScreen);
  };

  return (
    <View style={styles.flMainViewStyle}>
      <View style={{ flexDirection: 'row' }}>
        <View>
          <FastImage
            style={styles.icHelpStyle}
            source={icons.icHelp}
            resizeMode={FastImage.resizeMode.contain}
          />
        </View>
        <View style={styles.titleNameViewStyle}>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <Text
              style={styles.titleNameTextStyle}
              numberOfLines={1}
              ellipsizeMode="tail">
              Query title part 3
            </Text>
          </View>

          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <Text
              style={styles.dateTimeTextStyle}
              numberOfLines={1}
              ellipsizeMode="tail">
              28th Aug 2023
            </Text>
          </View>
        </View>

        <View style={styles.reviewViewStyle}>
          <Text
            style={styles.reviewTextStyle}
            numberOfLines={1}
            ellipsizeMode="tail">
            In Review
          </Text>
        </View>
      </View>

      <View style={{ flexDirection: 'row' }}>
        <View style={styles.icHelpStyle}></View>
        <View style={[styles.titleNameViewStyle, { marginTop: '2%' }]}>
          <Text
            style={styles.dateTimeTextStyle}
            numberOfLines={4}
            ellipsizeMode="tail">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed
            interdum tristique porta. Praesent non sagittis velit. Suspendisse
            turpis dui, consectetur at ante vel, condimentu Lorem ipsum dolor
            sit amet, consectetur adipiscing elit. Sed interdum tristique porta.
            Praesent non sagittis velit. Suspendisse turpis dui, consectetur at
            ante vel, condimentu
          </Text>
        </View>
      </View>
    </View>
  );
};

export default HelpAndSupportList;
