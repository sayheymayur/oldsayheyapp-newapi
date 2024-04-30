import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, Image, Modal } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import FastImage from 'react-native-fast-image';
import Loader from '../../../component/common/Loader';
import LrCustomButton from '../../Button/LrCustomButton';
import styles from './style';
import LrFlatlistStyle from '../../../style/LrFlatlistStyle';
import { commonText, icons, screenName } from '../../../theme';

const CallRequestModel = props => {
  const navigation = useNavigation();
  const {
    listenerDetails,
    OnclickClose,
    OnClickSendReq,
    uiFlag,
    OnClickCancelReq,
    timerSecond,
  } = props;

  const [_modalVisible, _setModalVisible] = useState(true);
  const [_showMinute, _setShowMinute] = useState(null);

  return (
    <View
      style={{
        justifyContent: 'center',
        alignItems: 'center',

        position: 'absolute',
        bottom: 0,
      }}>
      {/* <Modal
        animationType={'fade'}
        transparent={true}
        visible={_modalVisible}
        onRequestClose={() => {
          _setModalVisible(!_modalVisible);
        }}> */}
      <View style={styles.profileMainViewStyle}>
        {uiFlag == 2 ? (
          <Loader />
        ) : (
          <View
            style={[
              styles.profileUiViewStyle,
              { height: uiFlag == 0 ? '40%' : '35%' },
            ]}>
            {uiFlag == 0 ? (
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
            ) : (
              <View style={styles.cancelViewStyle}>
                <TouchableOpacity
                  style={styles.cancelTouchableStyle}
                  onPress={() => {}}></TouchableOpacity>
              </View>
            )}

            <View
              style={[
                LrFlatlistStyle.flMainViewStyle,
                { marginTop: -15, paddingTop: 0 },
              ]}>
              <TouchableOpacity activeOpacity={0.7}>
                <FastImage
                  style={styles.imgUserStyle}
                  source={{
                    uri: listenerDetails?.profilePhoto,
                    priority: FastImage.priority.high,
                  }}
                />
              </TouchableOpacity>
            </View>

            <View style={styles.desRowViewStyle}>
              <Text style={styles.userNameTextStyle}>
                {listenerDetails?.fullName}
              </Text>
              {uiFlag == 0 ? (
                <Text style={styles.desTextStyle}>
                  This offer is for 10 mins only.
                  {'\n'}
                  Speak out your problems
                  {'\n'}
                  to maximize your time
                </Text>
              ) : (
                <>
                  <Text style={styles.timerTextStyle}> Wait {timerSecond}</Text>
                </>
              )}
            </View>

            {uiFlag == 0 ? (
              <View style={styles.btnStartViewStyle}>
                <TouchableOpacity
                  style={styles.btnStartTouchableStyle}
                  onPress={() => OnClickSendReq()}>
                  <Text style={styles.btnTextStyle}>Start Call</Text>
                </TouchableOpacity>
              </View>
            ) : (
              <View style={styles.btnStartViewStyle}>
                <TouchableOpacity
                  style={styles.btnStartTouchableStyle}
                  onPress={() => OnClickCancelReq()}>
                  <Text style={styles.btnTextStyle}>Cancel Request</Text>
                </TouchableOpacity>
              </View>
            )}
          </View>
        )}
      </View>
      {/* </Modal> */}
    </View>
  );
};

export default CallRequestModel;
