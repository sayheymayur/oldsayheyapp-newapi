import React from "react";
import {
    View,
    Image,
} from "react-native";
import styles from "./style";

const NoRecordFound = (props) => {
    return (
        <View style={styles.noRecordFound}>
            <Image style={styles.noRecordNNoIntImageView} source={require('../../assets/icons/ic_norecord_found.png')} resizeMode={'contain'} />
            {/* <Text style={styles.userRegisterTitelText} allowFontScaling={false}>{props.title}</Text> */}
        </View>
    )
}
export default NoRecordFound