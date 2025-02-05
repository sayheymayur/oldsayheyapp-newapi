import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ActivityIndicator,
  Modal,
  StyleSheet,
  Dimensions,
} from 'react-native';
import Colors from '../../Styles/Colors';
import BackgroundBlue from '../Background/BackgroundBlue';

const screenWidth = Dimensions.get('screen').width;
const screenHeight = Dimensions.get('screen').height;

const LoaderFullScreen = props => {
  const [modalVisible, setModalVisible] = useState(true);

  return (
    <>
      <BackgroundBlue
        width={screenWidth}
        height={screenHeight}
        style={{ zIndex: -1, elevation: -1, position: 'absolute' }}
      />
      <View style={styles.container}>
        <Modal
          animationType={'fade'}
          transparent={true}
          visible={modalVisible}
          onRequestClose={() => {
            setModalVisible(!modalVisible);
          }}>
          <View style={styles.loaderContainer}>
            <View style={styles.loaderWrapper}>
              <ActivityIndicator size={64} color={'#C4FAE1'} />
            </View>
          </View>
        </Modal>
      </View>
    </>
  );
};

export default LoaderFullScreen;

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  loaderContainer: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },

  loaderWrapper: {
    width: screenWidth / 5,
    height: screenWidth / 5,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 12,

    paddingHorizontal: '3%',
  },
});
