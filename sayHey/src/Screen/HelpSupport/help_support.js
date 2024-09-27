import 'react-native-gesture-handler';
import React from "react";
import {
    SafeAreaView,
    Platform,
    Text,
    Dimensions,
    StatusBar,
    Image,
    TouchableOpacity,
    ImageBackground,
    View,
    ScrollView,
    Alert,
    Share,
    Linking,
    BackHandler
} from "react-native";
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import ScreenAnalytics from '../../data/ScreenAnalytics';
import common from "../../data/common";
import ProgressDialog from '../../component/progress_dialog';
import styles from './style';
const { width, height } = Dimensions.get('window');

export default class HelpSupport extends React.Component {

    constructor(props) {
        super(props);
        this.state = {
            showAlert: false,
            sessionId: '',
            emailId: '',
            contactNo: ''
        };
        this.back_Button_Press = this.back_Button_Press.bind(this);
    }

    componentDidMount() {

       ScreenAnalytics("HelpSupport");

        BackHandler.addEventListener('hardwareBackPress', this.back_Button_Press);
        AsyncStorage.getItem('accessToken').then(session => {
            this.setState({
                sessionId: session,
            });
            this.getHelpSupportDetail(session);
        });
    }

    componentWillUnmount() {
        BackHandler.removeEventListener('hardwareBackPress', this.back_Button_Press);
    }

    back_Button_Press = () => {
        this.props.navigation.goBack(null);
        return true;
    }

    showAlert = () => {
        this.setState({
            showAlert: true
        });
    };

    hideAlert = () => {
        this.setState({
            showAlert: false
        });
    };

    getHelpSupportDetail(session) {
        this.showAlert();
        axios.get(`${common.getURL()}sayhey/getHelpSupportDetail`, {
            "headers": {
                "content-type": "application/json",
                "Authorization": `Bearer ${session}`,
            },
        }).then(res => {

            if (res.data.success === true) {

                this.setState({
                    emailId: res.data.data.emailId,
                    contactNo: res.data.data.contactNo,
                })
                setTimeout(() => { this.hideAlert(); }, 1000);
            }
        }).catch(err => {
            setTimeout(() => { this.hideAlert(); }, 1000);
            Alert.alert(
                "Error",
                err.response.data.message,
                [
                    { text: "OK", onPress: () => null }
                ],
                { cancelable: false }
            );
        })
    }

    render() {
        const { showAlert, emailId, contactNo } = this.state;
        return (
            <SafeAreaView style={styles.safeAreaViewConainer}>
                <StatusBar backgroundColor={'#2E1730'} />
                <ImageBackground style={styles.userMobileRegisterImageBg} resizeMode='stretch' source={require('../../../assets/icons/ic_register_header_bg.png')}>
                    <View style={styles.ViewHeaderContainer}>
                        <TouchableOpacity onPress={() => {
                            this.props.navigation.goBack(null);
                        }}>
                            <Image
                                style={styles.backImageTag}
                                source={require('../../../assets/icons/ic_arrow_left.png')}
                                resizeMode={'contain'} />
                        </TouchableOpacity>
                        <Text style={styles.HeaderTitleTextTag}
                            numberOfLines={1} ellipsizeMode='tail' allowFontScaling={false}>Help & Support</Text>
                    </View>
                    <View style={styles.userRegisterCardView}>
                        <ScrollView showsVerticalScrollIndicator={false}>
                            <Image style={styles.aboutMeProfilePicImageBg}
                                resizeMode={'contain'} source={require('../../../assets/icons/ic_call_support_icon.png')} />
                            <Text style={styles.sayheyTitleText} allowFontScaling={false}>SayHey</Text>
                            <Text style={styles.helpMainText} allowFontScaling={false}>Please feel free to write to us at{'\n'}<Text style={styles.helpChildText} allowFontScaling={false}>{emailId}</Text> or you can reach us at<Text style={styles.helpChildText} allowFontScaling={false}>+91 {contactNo}</Text> and we will resolve{'\n'}your query at the earliest.</Text>
                            <View style={styles.buttonRowView}>
                                <TouchableOpacity style={styles.imageButton} onPress={() => {
                                    Linking.openURL(`mailto:${emailId}?subject=SayHey Support`);
                                }}>
                                    <Image style={styles.imageIcon} resizeMode={'contain'} source={require('../../../assets/icons/ic_support_mail.png')} />
                                </TouchableOpacity>
                                <TouchableOpacity style={styles.whatsappButton} onPress={() => {
                                    Linking.openURL(`whatsapp://send?phone=${contactNo}`);
                                }}>
                                    <Image style={styles.imageIcon} resizeMode={'contain'} source={require('../../../assets/icons/ic_support_whatsapp.png')} />
                                </TouchableOpacity>
                                <TouchableOpacity style={styles.callButton} onPress={() => {
                                    Linking.openURL(`tel:${contactNo}`)
                                }}>
                                    <Image style={styles.imageIcon} resizeMode={'contain'} source={require('../../../assets/icons/ic_support_call.png')} />
                                </TouchableOpacity>
                            </View>
                        </ScrollView>
                    </View>
                </ImageBackground>
                {showAlert &&
                    <ProgressDialog
                        onDismiss={() => {
                            this.setState({ showAlert: false, })
                        }} color={'white'} />
                }
            </SafeAreaView>
        )
    }
}