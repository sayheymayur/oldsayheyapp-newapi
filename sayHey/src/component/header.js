import React from "react";
import {
    View,
    TouchableOpacity,
    Image,
    Text
} from "react-native";
import styles from "./style";

const Header = (props) => {
    return (
        <View style={styles.headerView}>
            <TouchableOpacity style={styles.headerTouchableOpacity} onPress={props.onPress}>
                <Image style={styles.headerImageView} source={require('../../assets/icons/ic_arrow_left.png')} resizeMode={'contain'} />
            </TouchableOpacity>
            <Text style={styles.userRegisterTitelText} allowFontScaling={false}>{props.title}</Text>
            <TouchableOpacity onPress={() => {
                // this.props.navigation.goBack(null)
            }}>
                <Image style={{ width: 30, }}
                    // source={require('../../assets/icons/ic_arrow_left.png')}
                    resizeMode={'contain'} />
            </TouchableOpacity>
        </View>
    )
}
export default Header