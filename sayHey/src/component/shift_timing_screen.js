import React, { Component } from 'react';
import { TouchableOpacity, View } from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import XDate from 'xdate'; 

const ShiftTimingScreen = (props) => {
    return (
        <Provider>
            <Portal>
                <Modal animationType='slide' visible={true}
                    transparent={true}
                    onDismiss={props.onDismiss}
                    style={styles.progerssDialogs}>
                    <DotIndicator color='#3229BF' />
                </Modal>
            </Portal>
        </Provider>
    )
}
export default ShiftTimingScreen