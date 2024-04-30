import React from "react";
import {
    Modal,
    View,
    ImageBackground,
    Image,
    Text,
    TouchableOpacity,
    Dimensions
} from "react-native";
import { Portal, Provider, Dialog } from 'react-native-paper';
const { width, height } = Dimensions.get('window');
import styles from "./style";

const CategoryDetailsDailog = (props) => {
    return (
        <Provider>
            <Portal>
                <Modal animationType='slide' visible={true}>
                    <View style={styles.categoryDetailDailogView}>
                        <Image style={styles.categoryDetailDailogImage} resizeMode={'stretch'} source={{ uri: props.categoryImage }} />
                        <Text style={styles.categoryDetailDailogTextTitle} allowFontScaling={false}>{props.categoryName}</Text>
                        <Text style={styles.categoryDetailDailogTextDescription} allowFontScaling={false}>{props.categoryDesc}</Text>
                        <Text style={styles.categoryDetailDailogTextDescription} allowFontScaling={false}>#{props.categoryTags.toString().replace(/,/g, ',#')}</Text>
                        <TouchableOpacity style={styles.loginButton} onPress={props.onPress}>
                            <ImageBackground source={require('../../assets/icons/ic_avtar_button.png')}
                                style={styles.avatarButtonContainer}
                                resizeMode='contain'>
                                <Text style={styles.avtarButtonText} allowFontScaling={false}>OK</Text>
                            </ImageBackground>
                        </TouchableOpacity>
                    </View>
                </Modal>
            </Portal>
        </Provider >
    )
}
export default CategoryDetailsDailog