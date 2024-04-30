import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  Modal,
  Dimensions,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';

import LrCustomButton from '../../../Button/LrCustomButton';
import styles from '../style';

import { commonText, icons, screenName, colorName } from '../../../../theme';

const screenWidth = Dimensions.get('screen').width;
const screenHeight = Dimensions.get('screen').height;

const ReferEarnPopUpUI = props => {
  const navigation = useNavigation();
  const { OnClickRefer } = props;

  return (
    // <View
    //   style={{
    //     justifyContent: 'center',
    //     alignItems: 'center',
    //     width: '100%',
    //     position: 'absolute',
    //     bottom: 0,
    //   }}>

    <View
      style={{
        width: '100%',

        justifyContent: 'center',
        alignItems: 'center',

        // backgroundColor: colorName.blackRgbaColor3, // transparent
        backgroundColor: 'transparent',
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        // zIndex: 10,
        // position: 'absolute',
        // bottom: 0,
      }}>
      <View
        style={{
          width: '92%',
          height: screenWidth / 1.2,
          alignItems: 'center',
          backgroundColor: colorName.whiteColor,
          borderRadius: 10,

          paddingHorizontal: '3%',
          paddingTop: '2%',
          marginTop: '6%',

          // position: 'absolute',
          // bottom: 0,
        }}>
        <View style={styles.circleViewStyle}>
          <Image
            style={styles.imgCircleTopStyle}
            source={icons.icRefer}
            resizeMode={'contain'}></Image>
        </View>

        <View style={styles.titleViewStyle}>
          <View>
            <Text style={styles.titleTextStyle}>Refer & Earn</Text>
          </View>
          <View>
            <Text style={styles.amountTextStyle}>₹50.00</Text>
          </View>

          <View>
            <Text
              style={styles.contentTextStyle}
              numberOfLines={3}
              ellipsizeMode="tail">
              Refer & Earn Earn Rs 50 by{'\n'}
              referring "sayHey" to your Friends & Family
            </Text>
          </View>
        </View>
        <View style={[styles.btnViewStyle, { paddingBottom: '3%' }]}>
          <TouchableOpacity
            style={styles.btnClaimStyle}
            onPress={() => {
              OnClickRefer();
            }}>
            <Text style={styles.btnClaimTextStyle}>Refer & Earn Earn</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>

    // </View>
  );
};

export default ReferEarnPopUpUI;
