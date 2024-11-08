import React, { useState, useEffect } from 'react';
import { View, Image, TouchableOpacity, Text, Linking, Pressable } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import FastImage from 'react-native-fast-image';
import Moment from 'moment';
import styles from '../style';
import {
  colorName,
  commonText,
  icons,
  screenName,
  fontSize,
} from '../../../theme';
const WalletList = props => {
  const [_durationMinute, _setDurationMinute] = useState('');
  const [_durationSecond, _setDurationSecond] = useState('');

  const { wallethistory, OnClicKInfo } = props;

  const _referralTopup = 'referral topup';
  const navigation = useNavigation();

  const OnClickHelp = () => {
    navigation.navigate(screenName.FeedbackScreen);
  };

  return (
    <Pressable style={styles.flMainViewStyle}>
      <View style={{ flexDirection: 'row' }}>
        <TouchableOpacity activeOpacity={0.7}>
          <FastImage
            style={styles.imgUserStyle}
            source={{
              uri: wallethistory.profilePhoto,
              priority: FastImage.priority.high,
            }}
          />
          {/* <View style={styles.activeViewStyle} /> */}
        </TouchableOpacity>
        <View style={styles.userNameViewStyle}>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <Text
              style={styles.userNameTextStyle}
              numberOfLines={1}
              ellipsizeMode="tail">
              {wallethistory.transactionType == 'ListenerSession'
                ? wallethistory.fullName
                : wallethistory.fullName}
            </Text>

            {wallethistory.transactionType == 'ListenerSession' ? (
              <FastImage
                style={styles.icBlueTickStyle}
                source={icons.icVerifiedTick}
                resizeMode={FastImage.resizeMode.contain}
              />
            ) : null}
          </View>

          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <Text
              style={styles.dateTimeTextStyle}
              numberOfLines={1}
              ellipsizeMode="tail">
              {wallethistory.transactionType == 'ListenerSession'
                ? Moment(wallethistory.startDateTime).format('Do MMM YY H:mm')
                : Moment(wallethistory.createdDateTime).format(
                    'Do MMM YY H:mm',
                  )}
            </Text>
          </View>

          {wallethistory.transactionType == 'ListenerSession' ? (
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
                {wallethistory.transactionType == 'ListenerSession'
                  ? wallethistory.timeDiff
                  : null}
              </Text>
            </View>
          ) : null}

          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <Text
              style={styles.dateTimeTextStyle}
              numberOfLines={1}
              ellipsizeMode="tail">
              {wallethistory.transactionType == 'ListenerSession'
                ? wallethistory.description
                : null}
            </Text>
          </View>
        </View>

        <TouchableOpacity style={styles.helpTouchableStyle}>
          {wallethistory.isCredit === true ? (
            <Text
              style={styles.creditAmountStyle}
              numberOfLines={1}
              ellipsizeMode="tail">
              + {wallethistory.amount}
            </Text>
          ) : (
            <Text
              style={styles.debitAmountStyle}
              numberOfLines={1}
              ellipsizeMode="tail">
              - {wallethistory.amount}
            </Text>
          )}
        </TouchableOpacity>
      </View>
      <View style={styles.borderViewStyle}></View>
      <View style={styles.btnBookRowViewStyle}>
        {wallethistory.transactionType == 'WalletTopup' &&
          (wallethistory.description.toLowerCase() == _referralTopup ? null : (
            <TouchableOpacity
              style={styles.btnBookTouchableStyle}
              onPress={() => {
                Linking.openURL(wallethistory.sessionId);
              }}>
              <Image
                style={[
                  styles.icHelpStyle,
                  { tintColor: colorName.bgPurpleColor },
                ]}
                source={icons.icInvoice}
                resizeMode={FastImage.resizeMode.contain}
              />

              <Text
                style={[styles.helpTextStyle, { marginLeft: '4%' }]}
                numberOfLines={1}
                ellipsizeMode="tail">
                Invoice
              </Text>
            </TouchableOpacity>
          ))}

        <TouchableOpacity
          style={[
            styles.btnBookTouchableStyle,
            {
              width:
                wallethistory.description.toLowerCase() == _referralTopup
                  ? '49%'
                  : wallethistory.transactionType == 'WalletTopup'
                  ? '33%'
                  : '49%',
            },
          ]}
          onPress={() => {
            OnClicKInfo();
          }}>
          <Image
            style={[styles.icHelpStyle, { tintColor: colorName.bgPurpleColor }]}
            source={icons.ic_post_detail_icon}
            resizeMode={FastImage.resizeMode.contain}
          />

          <Text
            style={[styles.helpTextStyle, { marginLeft: '4%' }]}
            numberOfLines={1}
            ellipsizeMode="tail">
            info
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.btnBookTouchableStyle,
            {
              width:
                wallethistory.description.toLowerCase() == _referralTopup
                  ? '49%'
                  : wallethistory.transactionType == 'WalletTopup'
                  ? '33%'
                  : '49%',
            },
          ]}
          onPress={() => {
            OnClickHelp();
          }}>
          <Image
            style={[styles.icHelpStyle, { tintColor: colorName.bgPurpleColor }]}
            source={icons.icHelp}
            resizeMode={FastImage.resizeMode.contain}
          />

          <Text
            style={[styles.helpTextStyle, { marginLeft: '4%' }]}
            numberOfLines={1}
            ellipsizeMode="tail">
            Help
          </Text>
        </TouchableOpacity>

        {/* <TouchableOpacity style={styles.btnBookTouchableStyle}>
          <Text
            style={styles.helpTextStyle}
            numberOfLines={1}
            ellipsizeMode="tail">
            Book Again(₹49)
          </Text>
        </TouchableOpacity> */}
      </View>
    </Pressable>
  );
};

export default WalletList;
