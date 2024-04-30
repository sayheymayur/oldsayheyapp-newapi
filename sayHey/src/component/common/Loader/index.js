import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ActivityIndicator,
  Modal,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';

import styles from './style';

import { colorName, commonText, icons, screenName } from '../../../theme';

const Loader = props => {
  const navigation = useNavigation();
  const {} = props;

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
        <View style={styles.profileMainViewStyle}>
          <View style={styles.profileUiViewStyle}>
            <ActivityIndicator size="large" color={colorName.bgPurpleColor} />
          </View>
        </View>
      </Modal>
    </View>
  );
};

export default Loader;
