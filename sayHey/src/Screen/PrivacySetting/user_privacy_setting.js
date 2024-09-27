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
    Switch,
    ScrollView,
    Alert,
    AlertIOS,
    ToastAndroid,
    BackHandler,
} from "react-native";
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import ScreenAnalytics from '../../data/ScreenAnalytics';
import common from "../../data/common";
import ProgressDialog from '../../component/progress_dialog';
import styles from './style';
const { width, height } = Dimensions.get('window');

export default class UserPrivacySetting extends React.Component {

    constructor(props) {
        super(props);
        this.state = {
            showAlert: false,
            sessionId: '',
            pushNotification: false,
            pauseAll: false,
            postAndComments: false,
            followingAndFollowers: false,
            emailNotification: false,
            forumNotification: false,
        };
        this.back_Button_Press = this.back_Button_Press.bind(this);
    }

    componentDidMount() {

        ScreenAnalytics("UserPrivacySetting");

        BackHandler.addEventListener('hardwareBackPress', this.back_Button_Press);
        AsyncStorage.getItem('accessToken').then(session => {
            this.setState({
                sessionId: session,
            });
            this.getUserPrivacySettingsData(session);
        });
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

    componentWillUnmount() {
        BackHandler.removeEventListener('hardwareBackPress', this.back_Button_Press);
    }

    back_Button_Press = () => {
        this.props.navigation.goBack(null);
        return true;

    }

    notifyMessage(msg) {
        if (Platform.OS === 'android') {
            ToastAndroid.show(msg, ToastAndroid.LONG, ToastAndroid.BOTTOM,)
        } else {
            // AlertIOS.alert(msg);
        }
    }

    getUserPrivacySettingsData(session) {
        this.showAlert();
        axios.get(`${common.getURL()}sayhey/getUserPrivacySettingsData`, {
            "headers": {
                "content-type": "application/json",
                "Authorization": `Bearer ${session}`,
            },
        }).then(res => {
            if (res.data.success === true) {
                this.setState({
                    pushNotification: res.data.data.pushNotification,
                    pauseAll: res.data.data.pauseAll,
                    postAndComments: res.data.data.postAndComments,
                    followingAndFollowers: res.data.data.followingAndFollowers,
                    emailNotification: res.data.data.emailNotification,
                    forumNotification: res.data.data.forumNotification,
                    showAlert: false
                })
                // setTimeout(() => { this.hideAlert(); }, 1000);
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

    changeFarumNotification(value, notificationType) {
        if (notificationType === 'push') {
            this.setState({ pushNotification: value })
        } else if (notificationType === 'pause') {
            this.setState({ pauseAll: value })
        } else if (notificationType === 'post') {
            this.setState({ postAndComments: value })
        } else if (notificationType === 'following') {
            this.setState({ followingAndFollowers: value })
        } else if (notificationType === 'email') {
            this.setState({ emailNotification: value })
        } else if (notificationType === 'forum') {
            this.setState({ forumNotification: value })
        }
        setTimeout(() => { this.saveUserPrivacySettingsData(); }, 1000);
    }


    saveUserPrivacySettingsData = async () => {
        const params = {
            "pushNotification": this.state.pushNotification,
            "pauseAll": this.state.pauseAll,
            "postAndComments": this.state.postAndComments,
            "followingAndFollowers": this.state.followingAndFollowers,
            "emailNotification": this.state.emailNotification,
            "forumNotification": this.state.forumNotification
        }
        await axios.post(`${common.getURL()}sayhey/saveUserPrivacySettingsData`, params, {
            "headers": {
                "content-type": "application/json",
                "Authorization": `Bearer ${this.state.sessionId}`,
            },
        }).then(res => {
            if (res.data.success === true) {
                this.notifyMessage(res.data.message)
                // setTimeout(() => { this.hideAlert(); }, 1000);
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
        const { showAlert, pushNotification, pauseAll, postAndComments, followingAndFollowers, emailNotification, forumNotification } = this.state;
        return (
            <SafeAreaView style={styles.safeAreaViewConainer}>
                <StatusBar backgroundColor={'#2E1730'} />
                <ImageBackground style={styles.userMobileRegisterImageBg} resizeMode='stretch' source={require('../../../assets/icons/ic_register_header_bg.png')}>
                    <View style={styles.ViewHeaderContainer}>
                        <TouchableOpacity onPress={() => {
                            this.props.navigation.goBack(null)
                        }}>
                            <Image
                                style={styles.backImageTag}
                                source={require('../../../assets/icons/ic_arrow_left.png')}
                                resizeMode={'contain'} />
                        </TouchableOpacity>
                        <Text style={styles.HeaderTitleTextTag}
                            numberOfLines={1} ellipsizeMode='tail' allowFontScaling={false}>Privacy settings</Text>
                    </View>
                    <View style={styles.userRegisterCardView}>
                        {/* <ScrollView showsVerticalScrollIndicator={false}> */}
                        <View style={styles.userMainRowView}>
                            <Text style={styles.subTitleText} allowFontScaling={false}>Push notifications</Text>
                            <View style={{ borderColor: '#D9D9D9', backgroundColor: pushNotification ? '#3229BF' : '#D9D9D9', borderRadius: 50 }}>
                                <Switch
                                    trackColor={{ false: "transparent", true: "transparent" }}
                                    thumbColor={pushNotification ? "#fff" : "#fff"}
                                    ios_backgroundColor="#3229BF"
                                    style={{ transform: [{ scaleX: 1.3 }, { scaleY: 1.3 }] }}
                                    // style={{ transform: [{ scaleX: 2}, { scaleY: 1 }] }}
                                    onValueChange={(value) => this.changeFarumNotification(value, 'push')
                                    }
                                    value={pushNotification}
                                />
                            </View>
                        </View>
                        <View style={styles.userMainRowView1}>
                            <Text style={styles.subTitleText} allowFontScaling={false}>Pause all</Text>
                            <View style={{ borderColor: '#D9D9D9', backgroundColor: pauseAll ? '#3229BF' : '#D9D9D9', borderRadius: 50 }}>
                                <Switch
                                    trackColor={{ false: "transparent", true: "transparent" }}
                                    thumbColor={pauseAll ? "#fff" : "#fff"}
                                    ios_backgroundColor="#3229BF"
                                    style={{ transform: [{ scaleX: 1.3 }, { scaleY: 1.3 }] }}
                                    // style={{ transform: [{ scaleX: 2}, { scaleY: 1 }] }}
                                    onValueChange={(value) => this.changeFarumNotification(value, 'pause')
                                    }
                                    value={pauseAll}
                                />
                            </View>
                        </View>
                        <View style={styles.userMainRowView2}>
                            <Text style={styles.subTitleText} allowFontScaling={false}>Post and comments</Text>
                            <View style={{ borderColor: '#D9D9D9', backgroundColor: postAndComments ? '#3229BF' : '#D9D9D9', borderRadius: 50 }}>
                                <Switch
                                    trackColor={{ false: "transparent", true: "transparent" }}
                                    thumbColor={postAndComments ? "#fff" : "#fff"}
                                    ios_backgroundColor="#3229BF"
                                    style={{ transform: [{ scaleX: 1.3 }, { scaleY: 1.3 }] }}
                                    // style={{ transform: [{ scaleX: 2}, { scaleY: 1 }] }}
                                    onValueChange={(value) => this.changeFarumNotification(value, 'post')
                                    }
                                    value={postAndComments}
                                />
                            </View>
                        </View>
                        <View style={styles.userMainRowView2}>
                            <Text style={styles.subTitleText} allowFontScaling={false}>Following and followers</Text>
                            <View style={{ borderColor: '#D9D9D9', backgroundColor: followingAndFollowers ? '#3229BF' : '#D9D9D9', borderRadius: 50 }}>
                                <Switch
                                    trackColor={{ false: "transparent", true: "transparent" }}
                                    thumbColor={followingAndFollowers ? "#fff" : "#fff"}
                                    ios_backgroundColor="#3229BF"
                                    style={{ transform: [{ scaleX: 1.3 }, { scaleY: 1.3 }] }}
                                    onValueChange={(value) => this.changeFarumNotification(value, 'following')}
                                    value={followingAndFollowers}
                                />
                            </View>
                        </View>
                        <View style={styles.userMainRowView2}>
                            <Text style={styles.subTitleText} allowFontScaling={false}>Email notifications</Text>
                            <View style={{ borderColor: '#D9D9D9', backgroundColor: emailNotification ? '#3229BF' : '#D9D9D9', borderRadius: 50 }}>
                                <Switch
                                    trackColor={{ false: "transparent", true: "transparent" }}
                                    thumbColor={emailNotification ? "#fff" : "#fff"}
                                    ios_backgroundColor="#3229BF"
                                    style={{ transform: [{ scaleX: 1.3 }, { scaleY: 1.3 }] }}
                                    onValueChange={(value) => this.changeFarumNotification(value, 'email')}
                                    value={emailNotification}
                                />
                            </View>
                        </View>
                        <View style={styles.userMainRowView2}>
                            <Text style={styles.subTitleText} allowFontScaling={false}>Forums notifications</Text>
                            <View style={{ borderColor: '#D9D9D9', backgroundColor: forumNotification ? '#3229BF' : '#D9D9D9', borderRadius: 50 }}>
                                <Switch
                                    trackColor={{ false: "transparent", true: "transparent" }}
                                    thumbColor={forumNotification ? "#fff" : "#fff"}
                                    ios_backgroundColor="#3229BF"
                                    style={{ transform: [{ scaleX: 1.3 }, { scaleY: 1.3 }] }}
                                    onValueChange={(value) => this.changeFarumNotification(value, 'forum')}
                                    value={forumNotification}
                                />
                            </View>
                        </View>
                        {/* </ScrollView> */}
                    </View>
                </ImageBackground>
                {showAlert &&
                    <ProgressDialog
                        onDismiss={() => {
                            this.setState({ showAlert: false, })
                        }} color={'#2E1730'} />
                }
            </SafeAreaView>
        )
    }
}