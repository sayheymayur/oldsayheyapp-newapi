import React from "react";
import {
    Modal,
    Platform,
    Dimensions,
    View
} from "react-native";
import {
    BallIndicator,
    BarIndicator,
    DotIndicator,
    MaterialIndicator,
    PacmanIndicator,
    PulseIndicator,
    SkypeIndicator,
    UIActivityIndicator,
    WaveIndicator,
} from 'react-native-indicators';
import { Portal, Provider } from 'react-native-paper';
import styles from "./style";
const { height: SCREEN_HEIGHT } = Dimensions.get('window');
const IS_IPHONE_X = SCREEN_HEIGHT === 812 || SCREEN_HEIGHT === 896;
const STATUS_BAR_HEIGHT = Platform.OS === 'ios' ? (IS_IPHONE_X ? 44 : 20) : 0;

const ProgressDialog = (props) => {
    return (
        <View style={[styles.progerssDialogs, { marginRight: 10, }]}>
            {/* <Provider> */}
            {/* <Portal> */}
            {/* <Modal animationType='slide' visible={true} */}
            {/* transparent={true} */}
            {/* onDismiss={props.onDismiss} */}
            {/* style={[styles.progerssDialogs, { marginTop: STATUS_BAR_HEIGHT }]}> */}
            <MaterialIndicator size={22} color={props.color} />
            {/* </Modal> */}
            {/* </Portal> */}
            {/* </Provider> */}
        </View>
    )
}
export default ProgressDialog