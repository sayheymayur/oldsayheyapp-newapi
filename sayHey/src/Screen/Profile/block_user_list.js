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
    FlatList,
    ScrollView,
    Alert,
    Share,
    BackHandler,
    ToastAndroid,
    AlertIOS,
    Clipboard,
    Linking,
    RefreshControl,
    KeyboardAvoidingView
} from "react-native";
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import ScreenAnalytics from '../../data/ScreenAnalytics';
import common from "../../data/common";
import styles from './style';
const { width, height } = Dimensions.get('window');

export default class BlockUserList extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            showAlert: false,
            sessionId: '',
            userData: []
        };
        this.back_Button_Press = this.back_Button_Press.bind(this);
    }

    componentDidMount() {

        ScreenAnalytics("BlockUserList");

        BackHandler.addEventListener('hardwareBackPress', this.back_Button_Press);
        AsyncStorage.getItem('accessToken').then(session => {
            this.setState({
                sessionId: session,
            });
            this.getBlockUserList(session);
        });
    }

    _onRefresh = () => {
        this.setState({ isFetching: true, }, () => {
            this.getBlockUserList(this.state.sessionId);
        });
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

    unblockUser(blockUserId) {
        const params = {
        }
        axios.post(`${common.getURL()}sayhey/unblockUser?blockUserId=${blockUserId}`, params, {
            "headers": {
                "content-type": "application/json",
                "Authorization": `Bearer ${this.state.sessionId}`,
            },
        }).then(res => {
            if (res.data.success === true) {
                this.getBlockUserList(this.state.sessionId);
            }
        }).catch(err => {
            // setTimeout(() => { this.hideAlert(); }, 1000);
            Alert.alert(
                "Error",
                err.response.data.message,
                [
                    { text: "OK", onPress: () => null }
                ],
                { cancelable: false }
            );
        })
        // }
    }

    getBlockUserList(session) {
        this.showAlert();
        axios.get(`${common.getURL()}sayhey/blockUserList`, {
            "headers": {
                "content-type": "application/json",
                "Authorization": `Bearer ${session}`,
            },
        }).then(res => {
            if (res.data.success === true) {
                this.setState({
                    userData: res.data.data,
                    showAlert: false
                })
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

    renderUserData = ({ item, index }) => (
        <View style={styles.userDataRowContainer} >
            <ImageBackground style={[styles.postUserDescImageBg, { margin: 10 }]}>
                <Image style={styles.userPostDescProfilePic}
                    resizeMode={'contain'} source={item.profilePhoto === '' ? require('../../../assets/icons/ic_profile_pic.png') : { uri: item.profilePhoto }} />
            </ImageBackground>
            <View style={{ flex: 1 }}>
                <Text style={styles.blockUserNameText} allowFontScaling={false}>{item.username}</Text>
                <Text style={styles.blockUserPostText} allowFontScaling={false}>{item.postCount} posts</Text>
            </View>
            <TouchableOpacity activeOpacity={.8} onPress={() => {
                this.unblockUser(item.blockUserId)
            }}>
                <Text style={styles.unblockText} allowFontScaling={false}>unblock</Text>
            </TouchableOpacity>
        </View>
    );

    render() {
        const { showAlert, userData } = this.state;
        return (
            <SafeAreaView style={styles.safeAreaViewConainer}>
                <StatusBar backgroundColor={'#2E1730'} />
                <View style={styles.flexViewer}>
                    <View style={styles.ViewHeaderContainer}>
                        <TouchableOpacity onPress={() => {
                            // this.props.navigation.replace('SayHey');
                            this.back_Button_Press();
                        }}>
                            <Image
                                style={styles.backImageTag}
                                source={require('../../../assets/icons/ic_arrow_left.png')}
                                resizeMode={'contain'}
                            />
                        </TouchableOpacity>
                        <Text style={styles.HeaderTitleTextTag}
                            numberOfLines={1} ellipsizeMode='tail' allowFontScaling={false}>Unblock</Text>
                    </View>
                    <View style={styles.userListRegisterCardView}>
                        <FlatList
                            data={userData}
                            renderItem={this.renderUserData}
                            // keyExtractor={(item) => `${item.categoryId}`}
                            windowSize={10}
                            removeClippedSubviews={true}
                            maxToRenderPerBatch={10}
                            updateCellsBatchingPeriod={100}
                            style={{
                                alignContent: 'center',
                                alignSelf: 'center',
                                marginBottom: 20,
                                marginTop: 10,
                            }}
                            ListEmptyComponent={<View style={styles.noRecordFound}>
                                <Image style={styles.noRecordNNoIntImageView} source={require('../../../assets/icons/ic_no_block_user.png')} resizeMode={'contain'} />
                            </View>}
                            showsVerticalScrollIndicator={false} />
                    </View>
                </View>
            </SafeAreaView>
        )
    }
}