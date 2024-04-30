import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, Image, Modal } from 'react-native';
import { useNavigation } from '@react-navigation/native';

import styles from './style';

const UpdateStateModel = props => {
  const navigation = useNavigation();
  const { OnClickStateUpdate } = props;

  const [_modalVisible, _setModalVisible] = useState(true);

  return (
    // secondsToMinutes(timerSecond),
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
        <View style={styles.upStateMainViewStyle}>
          <View style={styles.upStateUiViewStyle}>
            <View style={styles.upDesRowViewStyle}>
              <Text style={styles.upDesTextStyle}>
                Please select your state
                {'\n'}
                for Invoicing purpose
              </Text>
            </View>

            <View style={styles.btnUpdateViewStyle}>
              <TouchableOpacity
                style={styles.btnUpdateTouchableStyle}
                onPress={() => {
                  OnClickStateUpdate();
                }}>
                <Text style={styles.btnUpdateTextStyle}>Update State</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
};

export default UpdateStateModel;
