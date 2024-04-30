import React, { useState, useEffect } from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import FastImage from 'react-native-fast-image';
import Moment from 'moment';

//style
import styles from '../style';

import { colorName, commonText, icons, screenName } from '../../../theme';

const ListenerSessionsList = props => {
  const { sessionDetails } = props;

  const navigation = useNavigation();

  const OnClickHelp = () => {
    // navigation.navigate(screenName.HelpAndSupportScreen);
    navigation.navigate(screenName.FeedbackScreen);
  };

  return (
    <>
      <View style={styles.flMainViewStyle}>
        <View style={{ flexDirection: 'row' }}>
          <TouchableOpacity activeOpacity={0.7}>
            <FastImage
              style={styles.imgUserStyle}
              source={{
                uri: sessionDetails.profilePhoto,
                priority: FastImage.priority.high,
                cache: FastImage.cacheControl.immutable,
              }}></FastImage>
            {/* <View style={styles.activeViewStyle} />  */}
          </TouchableOpacity>
          <View style={styles.userNameViewStyle}>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Text
                style={styles.userNameTextStyle}
                numberOfLines={1}
                ellipsizeMode="tail">
                {sessionDetails.fullName}
              </Text>
              <FastImage
                style={styles.icBlueTickStyle}
                source={icons.icVerifiedTick}
                resizeMode={FastImage.resizeMode.contain}
              />
            </View>

            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Text
                style={styles.dateTimeTextStyle}
                numberOfLines={1}
                ellipsizeMode="tail">
                {Moment(sessionDetails.startDateTime).format('Do MMM YY H:mm')}
              </Text>
            </View>

            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Text
                style={styles.dateTimeTextStyle}
                numberOfLines={1}
                ellipsizeMode="tail">
                Duration:
              </Text>

              <Text
                style={[
                  styles.dateTimeTextStyle,
                  { color: colorName.pinkColor, marginLeft: '2%' },
                ]}
                numberOfLines={1}
                ellipsizeMode="tail">
                {sessionDetails.timeDiff}
              </Text>
            </View>

            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Text
                style={styles.dateTimeTextStyle}
                numberOfLines={1}
                ellipsizeMode="tail">
                {sessionDetails.description}
              </Text>
            </View>
          </View>

          <TouchableOpacity
            style={styles.helpTouchableStyle}
            onPress={() => {
              OnClickHelp();
            }}>
            <FastImage
              style={styles.icHelpStyle}
              source={icons.icHelp}
              resizeMode={FastImage.resizeMode.contain}
            />

            <Text
              style={styles.helpTextStyle}
              numberOfLines={1}
              ellipsizeMode="tail">
              Help
            </Text>
          </TouchableOpacity>
        </View>

        {/* <View style={styles.borderViewStyle}></View> */}

        {/* <View style={styles.btnBookRowViewStyle}>
            <TouchableOpacity
              style={styles.btnBookTouchableStyle}
              onPress={() => {}}>
              <Image
                style={[
                  styles.icHelpStyle,
                  { tintColor: colorName.bgPurpleColor },
                ]}
                source={icons.icInvoice}
                resizeMode={FastImage.resizeMode.contain}
              />

              <Text
                style={[styles.helpTextStyle, { marginLeft: '2%' }]}
                numberOfLines={1}
                ellipsizeMode="tail">
                {commonText.invoice}
              </Text>
            </TouchableOpacity>
          </View> */}
      </View>
    </>
  );
};

export default ListenerSessionsList;
