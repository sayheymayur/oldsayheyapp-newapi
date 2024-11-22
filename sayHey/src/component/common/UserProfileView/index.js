import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, Image, Modal } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import FastImage from 'react-native-fast-image';

import LrCustomButton from '../../Button/LrCustomButton';
import styles from './style';
import LrFlatlistStyle from '../../../style/LrFlatlistStyle';
import { commonText, icons, screenName } from '../../../theme';

const UserProfileView = props => {
  const navigation = useNavigation();
  const { listenerDetails, OnclickClose, viewProfileFlag } = props;

  const [_modalVisible, _setModalVisible] = useState(true);
  const [_selectAmount, _setSelectAmount] = useState(null);

  // ================================== On Click Select Function ==================================
  const OnClickSelectAmount = amount => {
    _setSelectAmount(amount);
  };
  // ================================== On Click AddMoney Function ==================================
  const OnClickAddMoney = () => {
    _setModalVisible(false);
    navigation.navigate(screenName.PaymentScreen, {
      _rechargeAmount: _selectAmount,
    });
  };

  return (
    <View
      style={{
        justifyContent: 'center',
        alignItems: 'center',
      }}>
      <Modal
        animationType={'fade'}
        transparent={true}
        visible={_modalVisible}
        onRequestClose={() => {
          _setModalVisible(!_modalVisible);
        }}>
        <View style={styles.profileMainViewStyle}>
          {viewProfileFlag == 1 ? (
            <View style={styles.profileUiViewStyle}>
              <View style={styles.cancelViewStyle}>
                <TouchableOpacity
                  style={styles.cancelTouchableStyle}
                  onPress={() => OnclickClose()}>
                  <Image
                    style={styles.icCancelStyle}
                    source={icons.icCancel}
                    resizeMode={'contain'}
                  />
                </TouchableOpacity>
              </View>
              <View
                style={[
                  LrFlatlistStyle.flMainViewStyle,
                  { marginTop: -15, paddingTop: 0 },
                ]}>
                <TouchableOpacity activeOpacity={0.7}>
                  <FastImage
                    style={LrFlatlistStyle.imgUserStyle}
                    source={{
                      uri: listenerDetails?.profilePhoto,
                      priority: FastImage.priority.high,
                    }}
                  />
                </TouchableOpacity>
                <View style={[LrFlatlistStyle.userNameViewStyle]}>
                  <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                    <Text
                      style={LrFlatlistStyle.userNameTextStyle}
                      numberOfLines={1}
                      ellipsizeMode="tail">
                      {listenerDetails?.fullName}
                    </Text>
                    <FastImage
                      style={LrFlatlistStyle.icBlueTickStyle}
                      source={icons.icVerifiedTick}
                      resizeMode={FastImage.resizeMode.contain}
                    />
                  </View>

                  <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                    <Text
                      style={LrFlatlistStyle.languageTextStyle}
                      numberOfLines={1}
                      ellipsizeMode="tail">
                      {listenerDetails?.languageKnown}
                    </Text>
                  </View>

                  {/* comment by rahul patek 2024-01-30 */}

                  {/* <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                    <Text
                      style={LrFlatlistStyle.userNameTextStyle}
                      numberOfLines={1}
                      ellipsizeMode="tail">
                      {listenerDetails?.userRating}
                    </Text>
                    <FastImage
                      style={LrFlatlistStyle.icStarStyle}
                      source={icons.icStarFill}
                      resizeMode={FastImage.resizeMode.contain}
                    />
                  </View> */}
                </View>
              </View>

              <View style={styles.desRowViewStyle}>
                <Text
                  style={styles.desTextStyle}
                  numberOfLines={12}
                  ellipsizeMode="tail">
                  {listenerDetails?.bio}
                </Text>
              </View>
            </View>
          ) : viewProfileFlag == 0 ? (
            <View style={styles.profileUiViewStyle}>
              <View style={styles.cancelViewStyle}>
                <TouchableOpacity
                  style={styles.cancelTouchableStyle}
                  onPress={() => OnclickClose()}>
                  <Image
                    style={styles.icCancelStyle}
                    source={icons.icCancel}
                    resizeMode={'contain'}
                  />
                </TouchableOpacity>
              </View>

              <View style={styles.warningViewStyle}>
                <Text
                  style={styles.warningTextStyle}
                  numberOfLines={1}
                  ellipsizeMode="tail">
                  Minimum balance of 10 minutes (INR{' '}
                  {listenerDetails?.userRate * 10}) is
                </Text>
                <Text
                  style={styles.warningTextStyle}
                  numberOfLines={1}
                  ellipsizeMode="tail">
                  required to start call with {listenerDetails?.fullName}
                </Text>
              </View>
              <View style={[styles.warningViewStyle, { paddingTop: '4%' }]}>
                <Text
                  style={styles.rechargeTextStyle}
                  numberOfLines={1}
                  ellipsizeMode="tail">
                  Recharge Now
                </Text>
                <Text
                  style={styles.tipsTextStyle}
                  numberOfLines={1}
                  ellipsizeMode="tail">
                  Tips: 95% users recharge for 10 mins or more
                </Text>
              </View>

              <View style={[styles.btnViewStyle, { paddingTop: '5%' }]}>
                {/* <TouchableOpacity
                  style={
                    _selectAmount == 50
                      ? styles.btnSelectTouchableStyle
                      : styles.btnTouchableStyle
                  }
                  onPress={() => OnClickSelectAmount(50)}>
                  <Text
                    style={styles.rsTextStyle}
                    numberOfLines={1}
                    ellipsizeMode="tail">
                    ₹ 50
                  </Text>
                </TouchableOpacity> */}
                <TouchableOpacity
                  style={
                    _selectAmount == 100
                      ? styles.btnSelectTouchableStyle
                      : styles.btnTouchableStyle
                  }
                  onPress={() => OnClickSelectAmount(100)}>
                  <Text
                    style={styles.rsTextStyle}
                    numberOfLines={1}
                    ellipsizeMode="tail">
                    ₹ 100
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={
                    _selectAmount == 200
                      ? styles.btnSelectTouchableStyle
                      : styles.btnTouchableStyle
                  }
                  onPress={() => OnClickSelectAmount(200)}>
                  <Text
                    style={styles.rsTextStyle}
                    numberOfLines={1}
                    ellipsizeMode="tail">
                    ₹ 200
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={
                    _selectAmount == 300
                      ? styles.btnSelectTouchableStyle
                      : styles.btnTouchableStyle
                  }
                  onPress={() => OnClickSelectAmount(300)}>
                  <Text
                    style={styles.rsTextStyle}
                    numberOfLines={1}
                    ellipsizeMode="tail">
                    ₹ 300
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={
                    _selectAmount == 400
                      ? styles.btnSelectTouchableStyle
                      : styles.btnTouchableStyle
                  }
                  onPress={() => OnClickSelectAmount(400)}>
                  <Text
                    style={styles.rsTextStyle}
                    numberOfLines={1}
                    ellipsizeMode="tail">
                    ₹ 400
                  </Text>
                </TouchableOpacity>
              </View>
              <View style={[styles.btnViewStyle, { paddingTop: '3%' }]}>
                <TouchableOpacity
                  style={
                    _selectAmount == 500
                      ? styles.btnSelectTouchableStyle
                      : styles.btnTouchableStyle
                  }
                  onPress={() => OnClickSelectAmount(500)}>
                  <Text
                    style={styles.rsTextStyle}
                    numberOfLines={1}
                    ellipsizeMode="tail">
                    ₹ 500
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={
                    _selectAmount == 1000
                      ? styles.btnSelectTouchableStyle
                      : styles.btnTouchableStyle
                  }
                  onPress={() => OnClickSelectAmount(1000)}>
                  <Text
                    style={styles.rsTextStyle}
                    numberOfLines={1}
                    ellipsizeMode="tail">
                    ₹ 1000
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={
                    _selectAmount == 1500
                      ? styles.btnSelectTouchableStyle
                      : styles.btnTouchableStyle
                  }
                  onPress={() => OnClickSelectAmount(1500)}>
                  <Text
                    style={styles.rsTextStyle}
                    numberOfLines={1}
                    ellipsizeMode="tail">
                    ₹ 1500
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={
                    _selectAmount == 2000
                      ? styles.btnSelectTouchableStyle
                      : styles.btnTouchableStyle
                  }
                  onPress={() => OnClickSelectAmount(2000)}>
                  <Text
                    style={styles.rsTextStyle}
                    numberOfLines={1}
                    ellipsizeMode="tail">
                    ₹ 2000
                  </Text>
                </TouchableOpacity>
              </View>

              {_selectAmount != null ? (
                <View style={styles.btnAddMoneyViewStyle}>
                  <LrCustomButton
                    title={'Add Money'}
                    Onclick={OnClickAddMoney}
                  />
                </View>
              ) : null}
            </View>
          ) : viewProfileFlag == 2 ? (
            <View style={styles.profileUiViewStyle}>
              <View style={styles.cancelViewStyle}>
                <TouchableOpacity
                  style={styles.cancelTouchableStyle}
                  onPress={() => OnclickClose()}>
                  <Image
                    style={styles.icCancelStyle}
                    source={icons.icCancel}
                    resizeMode={'contain'}
                  />
                </TouchableOpacity>
              </View>

              <View style={styles.warningViewStyle}>
                <Text
                  style={styles.warningTextStyle}
                  numberOfLines={1}
                  ellipsizeMode="tail">
                  Minimum balance of 5 minutes (INR{' '}
                  {listenerDetails?.userChatRate * 5}) is
                </Text>
                <Text
                  style={styles.warningTextStyle}
                  numberOfLines={1}
                  ellipsizeMode="tail">
                  required to start chat with {listenerDetails?.fullName}
                </Text>
              </View>
              <View style={[styles.warningViewStyle, { paddingTop: '4%' }]}>
                <Text
                  style={styles.rechargeTextStyle}
                  numberOfLines={1}
                  ellipsizeMode="tail">
                  Recharge Now
                </Text>
                <Text
                  style={styles.tipsTextStyle}
                  numberOfLines={1}
                  ellipsizeMode="tail">
                  Tips: 95% users recharge for 5 mins or more
                </Text>
              </View>

              <View style={[styles.btnViewStyle, { paddingTop: '5%' }]}>
                <TouchableOpacity
                  style={
                    _selectAmount == 50
                      ? styles.btnSelectTouchableStyle
                      : styles.btnTouchableStyle
                  }
                  onPress={() => OnClickSelectAmount(50)}>
                  <Text
                    style={styles.rsTextStyle}
                    numberOfLines={1}
                    ellipsizeMode="tail">
                    ₹ 50
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={
                    _selectAmount == 100
                      ? styles.btnSelectTouchableStyle
                      : styles.btnTouchableStyle
                  }
                  onPress={() => OnClickSelectAmount(100)}>
                  <Text
                    style={styles.rsTextStyle}
                    numberOfLines={1}
                    ellipsizeMode="tail">
                    ₹ 100
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={
                    _selectAmount == 200
                      ? styles.btnSelectTouchableStyle
                      : styles.btnTouchableStyle
                  }
                  onPress={() => OnClickSelectAmount(200)}>
                  <Text
                    style={styles.rsTextStyle}
                    numberOfLines={1}
                    ellipsizeMode="tail">
                    ₹ 200
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={
                    _selectAmount == 300
                      ? styles.btnSelectTouchableStyle
                      : styles.btnTouchableStyle
                  }
                  onPress={() => OnClickSelectAmount(300)}>
                  <Text
                    style={styles.rsTextStyle}
                    numberOfLines={1}
                    ellipsizeMode="tail">
                    ₹ 300
                  </Text>
                </TouchableOpacity>
              </View>
              <View style={[styles.btnViewStyle, { paddingTop: '3%' }]}>
                <TouchableOpacity
                  style={
                    _selectAmount == 500
                      ? styles.btnSelectTouchableStyle
                      : styles.btnTouchableStyle
                  }
                  onPress={() => OnClickSelectAmount(500)}>
                  <Text
                    style={styles.rsTextStyle}
                    numberOfLines={1}
                    ellipsizeMode="tail">
                    ₹ 500
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={
                    _selectAmount == 1000
                      ? styles.btnSelectTouchableStyle
                      : styles.btnTouchableStyle
                  }
                  onPress={() => OnClickSelectAmount(1000)}>
                  <Text
                    style={styles.rsTextStyle}
                    numberOfLines={1}
                    ellipsizeMode="tail">
                    ₹ 1000
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={
                    _selectAmount == 1500
                      ? styles.btnSelectTouchableStyle
                      : styles.btnTouchableStyle
                  }
                  onPress={() => OnClickSelectAmount(1500)}>
                  <Text
                    style={styles.rsTextStyle}
                    numberOfLines={1}
                    ellipsizeMode="tail">
                    ₹ 1500
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={
                    _selectAmount == 2000
                      ? styles.btnSelectTouchableStyle
                      : styles.btnTouchableStyle
                  }
                  onPress={() => OnClickSelectAmount(2000)}>
                  <Text
                    style={styles.rsTextStyle}
                    numberOfLines={1}
                    ellipsizeMode="tail">
                    ₹ 2000
                  </Text>
                </TouchableOpacity>
              </View>

              {_selectAmount != null ? (
                <View style={styles.btnAddMoneyViewStyle}>
                  <LrCustomButton
                    title={'Add Money'}
                    Onclick={OnClickAddMoney}
                  />
                </View>
              ) : null}
            </View>
          ) : null}
        </View>
      </Modal>
    </View>
  );
};

export default UserProfileView;
