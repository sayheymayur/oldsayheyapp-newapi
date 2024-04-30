import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ActivityIndicator,
  Modal,
  Image,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Moment from 'moment';
import styles from './style';

import { colorName, commonText, icons, screenName } from '../../../theme';

const Information = props => {
  const navigation = useNavigation();
  const { paymentDetails, OnClickClose } = props;

  const [_modalVisible, _setModalVisible] = useState(true);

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
          <View style={styles.profileUiViewStyle}>
            <View style={styles.cancelViewStyle}>
              <TouchableOpacity
                style={styles.cancelTouchableStyle}
                onPress={() => OnClickClose()}>
                <Image
                  style={styles.icCancelStyle}
                  source={icons.icCancel}
                  resizeMode={'contain'}
                />
              </TouchableOpacity>
            </View>

            <View style={styles.desViewStyle}>
              <View style={styles.rowViewStyle}>
                <Text style={styles.titleTextStyle}>Amount : </Text>

                <Text
                  style={styles.valueTextStyle}
                  numberOfLines={1}
                  ellipsizeMode="tail">
                  ₹ {paymentDetails?.amount}
                </Text>
              </View>
              <View style={styles.rowViewStyle}>
                <Text style={styles.titleTextStyle}>RefId : </Text>

                <Text
                  style={styles.valueTextStyle}
                  numberOfLines={1}
                  ellipsizeMode="tail">
                  {paymentDetails?.clientRefId}
                </Text>
              </View>
              <View style={styles.rowViewStyle}>
                <Text style={styles.titleTextStyle}>Date : </Text>

                <Text
                  style={styles.valueTextStyle}
                  numberOfLines={1}
                  ellipsizeMode="tail">
                  {Moment(paymentDetails?.createdDateTime).format(
                    'Do MMM YY, h:mm',
                  )}
                </Text>
              </View>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
};

export default Information;
