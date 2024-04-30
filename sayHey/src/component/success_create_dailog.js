import React from "react";
import {
    ImageBackground,
    TouchableOpacity,
    Image,
    Text,
    useColorScheme,
    View
} from "react-native";
import { Dialog, Portal, Provider } from 'react-native-paper';
import styles from "./style";

const SuccessCreateDailog = (props) => {
    return (
        <Provider>
            <Portal>
                <Dialog onDismiss={props.onDismiss} visible={true} style={{ backgroundColor: 'white' }}>
                    <Dialog.Title style={styles.dailogTitle}>{props.titleMsg}</Dialog.Title>
                    <Dialog.Content >
                        <ImageBackground style={styles.dailogImageBackground} source={require('../../assets/icons/ic_dailog_bg.png')}>
                            <Image style={styles.dailogLogoImageMessage} resizeMode={'contain'} source={props.imagePath} />
                            <Text style={styles.dailogTextMessageTitle}>{props.responseMessage}</Text>
                            <TouchableOpacity style={styles.loginButton1} onPress={props.onPress}>
                                <Text style={styles.avtarButtonText} allowFontScaling={false}>Great!</Text>
                            </TouchableOpacity>
                        </ImageBackground>
                    </Dialog.Content>
                </Dialog>
            </Portal>
        </Provider>
    )
}
export default SuccessCreateDailog