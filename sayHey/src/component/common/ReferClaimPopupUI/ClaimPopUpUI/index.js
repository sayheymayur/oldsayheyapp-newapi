import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, Image, Modal } from 'react-native';
import { useNavigation } from '@react-navigation/native';

import LrCustomButton from '../../../Button/LrCustomButton';
import styles from '../style';

import { commonText, icons, screenName } from '../../../../theme';

const ClaimPopUpUI = props => {
  const navigation = useNavigation();
  const { uiFlag } = props;

  // OnClickClaimNow = () => {
  //   // navigation.replace('WalletScreen')

  //   navigation.navigate(screenName.BottomNavigation, {
  //     screen: screenName.WalletScreen,
  //   });

  //   // props.navigation.reset({
  //   //   index: 0,
  //   //   routes: [{ name: screenName.BottomNavigation }],
  //   // });
  // };

  return (
    // <View
    //   style={{
    //     justifyContent: 'center',
    //     alignItems: 'center',
    //     width: '100%',
    //     position: 'absolute',
    //     bottom: 0,
    //   }}>

    <View style={styles.uiMainViewStyle}>
      <View style={styles.bottomUiViewStyle}>
        <View style={styles.circleViewStyle}>
          <Image
            style={styles.imgCircleTopStyle}
            source={icons.icCongratulations}
            resizeMode={'contain'}></Image>
        </View>

        <View style={styles.titleViewStyle}>
          <View>
            <Text style={styles.titleTextStyle}>Congratulations</Text>
          </View>
          <View>
            <Text style={styles.amountTextStyle}>₹50.00</Text>
          </View>

          <View>
            <Text
              style={styles.contentTextStyle}
              numberOfLines={3}
              ellipsizeMode="tail">
              we have added ₹50 to your wallet,{'\n'} claim it on your listening
              session
            </Text>
          </View>
        </View>
        <View style={styles.btnViewStyle}>
          <TouchableOpacity
            style={styles.btnClaimStyle}
            onPress={() => {
              navigation.replace(screenName.BottomNavigation, {
                walletNavigation: 1,
              });
            }}>
            <Text style={styles.btnClaimTextStyle}>Claim Now</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>

    // </View>
  );
};

export default ClaimPopUpUI;
