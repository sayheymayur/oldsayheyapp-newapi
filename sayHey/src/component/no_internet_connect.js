import React from "react";
import {
    View,
    Image,
} from "react-native";
import styles from "./style";

const NoInterNetConnection = (props) => {
    return (
        <View style={styles.noRecordFound}>
            <Image style={styles.noRecordNNoIntImageView} source={require('../../assets/icons/ic_no_internet.png')} resizeMode={'contain'} />
            {/* <Text style={styles.userRegisterTitelText} allowFontScaling={false}>{props.title}</Text> */}
        </View>
    )
}
export default NoInterNetConnection