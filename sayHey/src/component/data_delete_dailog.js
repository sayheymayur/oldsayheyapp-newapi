import React from "react";
import {
    ImageBackground,
    TouchableOpacity,
    Image,
    Text,
    View
} from "react-native";
import { Dialog, Portal, Provider } from 'react-native-paper';
import styles from "./style";

const DataDeleteDailog = (props) => {
    return (
        <Provider>
            <Portal>
                <Dialog onDismiss={props.onDismiss} visible={true} style={{ backgroundColor: 'white' }}>
                    <Dialog.Title style={styles.dailogTitle}>{props.titleMsg}</Dialog.Title>
                    <Dialog.Content >
                        <ImageBackground style={styles.dailogImageBackground} source={require('../../assets/icons/ic_dailog_bg.png')}>
                            <Image style={styles.dailogLogoImageMessage} resizeMode={'contain'} source={props.imagePath} />
                            <Text style={styles.dailogTextMessageTitle}>{props.responseMessage}</Text>
                            <View style={styles.yesNNoRowView}>
                                <TouchableOpacity style={styles.yesNNoButton} onPress={props.SayYes}>
                                    <Text style={styles.avtarButtonText} allowFontScaling={false}>Yes</Text>
                                </TouchableOpacity>
                                <TouchableOpacity style={styles.yesNNoButton} onPress={props.SayNo}>
                                    <Text style={styles.avtarButtonText} allowFontScaling={false}>No</Text>
                                </TouchableOpacity>
                            </View>
                        </ImageBackground>
                    </Dialog.Content>
                </Dialog>
            </Portal>
        </Provider>
    )
}
export default DataDeleteDailog