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
    Alert,
    ToastAndroid,
    AlertIOS
} from "react-native";
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import ScreenAnalytics from '../../data/ScreenAnalytics';
import common from "../../data/common";
import ProgressDialog from '../../component/progress_dialog';
import styles from './style';

const { width, height } = Dimensions.get('window');

export default class InfluencersList extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            sessionId: '',
            showAlert: false,
            influencersLists: []
        };
    }

    componentDidMount() {

       ScreenAnalytics("InfluencersList");

        AsyncStorage.getItem('accessToken').then(session => {
            this.setState({
                sessionId: session,
            })
            this.getInfluencersList(session, true);
        });
    }

    getInfluencersList(session, isShowAlert) {
        { isShowAlert && this.showAlert(); }
        axios.get(`${common.getURL()}sayhey/getTopInfluencers`, {
            "headers": {
                "content-type": "application/json",
                "Authorization": `Bearer ${session}`,
            },
        }).then(res => {
            if (res.data.success === true) {
                let influencersLists = [];
                res.data.data.forEach(item => {
                    influencersLists.push({
                        userId: item.userId,
                        username: item.username,
                        mobileNo: item.mobileNo,
                        emailId: item.emailId,
                        fullName: item.fullName,
                        dob: item.dob,
                        gender: item.gender,
                        profilePhoto: item.profilePhoto,
                        createdDateTime: item.createdDateTime,
                        status: item.status,
                        bio: item.bio,
                        isAvatar: item.isAvatar,
                        postCount: item.postCount,
                        followersCount: item.followersCount,
                        followingCount: item.followingCount,
                        isFollowing: false
                    })

                    // setTimeout(() => { this.hideAlert(); }, 1000);
                })
                this.setState({
                    influencersLists: influencersLists,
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

    notifyMessage(msg) {
        if (Platform.OS === 'android') {
            ToastAndroid.show(msg, ToastAndroid.LONG, ToastAndroid.BOTTOM,)
        } else {
            // AlertIOS.alert(msg);
        }
    }

    followUnFollowUser(userId, username, userFollow) {
        const params = {
            "followUserId": userId,
            "follow": userFollow === true ? false : true
        }
        axios.post(`${common.getURL()}sayhey/followUnFollowUser`, params, {
            "headers": {
                "content-type": "application/json",
                "Authorization": `Bearer ${this.state.sessionId}`,
            },
        }).then(res => {
            if (res.data.success === true) {
                // this.getInfluencersList(this.state.sessionId, false);
                // setTimeout(() => { this.hideAlert(); }, 1000);
                let influencersLists = [];
                this.state.influencersLists.forEach(item => {
                    influencersLists.push({
                        userId: item.userId,
                        username: item.username,
                        mobileNo: item.mobileNo,
                        emailId: item.emailId,
                        fullName: item.fullName,
                        dob: item.dob,
                        gender: item.gender,
                        profilePhoto: item.profilePhoto,
                        createdDateTime: item.createdDateTime,
                        status: item.status,
                        bio: item.bio,
                        isAvatar: item.isAvatar,
                        postCount: item.postCount,
                        followersCount: item.followersCount,
                        followingCount: item.followingCount,
                        isFollowing: item.userId === userId ? item.isFollowing === true ? false : true : item.isFollowing
                    })
                })
                // this.notifyMessage(`You have ${userFollow === 1 ? 'Unfollowed' : 'followed'} ` + username)
                this.setState({
                    influencersLists: influencersLists,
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

    rendeInfluencers = ({ item, index }) => (
        <View style={styles.postDescListColumnView}>
            <View style={styles.postDescListRowView} >
                <TouchableOpacity style={styles.influencerProfileButton} onPress={() => {
                    this.state.userId === item.userId ? this.props.navigation.navigate('UserProfile') : this.props.navigation.navigate('OtherUserProfile', {
                        userId: item.userId,
                        userFollow: item.userFollow
                    });
                }}>
                    <ImageBackground style={styles.postUserDescImageBg}>
                        <Image style={styles.userPostDescProfilePic}
                            resizeMode={'contain'} source={item.profilePhoto === '' ? require('../../../assets/icons/ic_profile_pic.png') : { uri: item.profilePhoto }} />
                    </ImageBackground>
                    <View style={{
                        flex: 1, alignContent: 'center',
                        alignItems: 'center',
                        alignSelf: 'center',
                        justifyContent: 'center',
                    }}>
                        <Text style={styles.userDescText} allowFontScaling={false}>{item.username}</Text>
                        {/* <Text style={styles.userSubTitleText} allowFontScaling={false}>{item.username}</Text> */}
                    </View>
                </TouchableOpacity>
                <TouchableOpacity style={styles.followButton} onPress={() => {
                    this.followUnFollowUser(item.userId, item.username, item.isFollowing)
                }}>
                    <Text style={styles.userFollowText} allowFontScaling={false}>{item.isFollowing === true ? "Buddies" : "+Buddy"}</Text>
                </TouchableOpacity>
            </View>
        </View>
    );

    render() {
        const { showAlert, influencersLists, } = this.state;
        return (
            <SafeAreaView style={styles.safeAreaViewConainer}>
                <StatusBar backgroundColor={'#2E1730'} />
                <Image style={styles.logoImage} resizeMode='contain' source={require('../../../assets/icons/splash_logo.png')} />
                <View style={styles.userRegisterCardView}>
                    <FlatList
                        data={influencersLists}
                        renderItem={this.rendeInfluencers}
                        windowSize={10}
                        removeClippedSubviews={true}
                        maxToRenderPerBatch={10}
                        updateCellsBatchingPeriod={100}
                        keyExtractor={(item) => `${item.userId}`}
                        showsVerticalScrollIndicator={false}
                        ListHeaderComponent={<View>
                            <Text style={styles.issueTitelText} allowFontScaling={false}>Discover trending Influencers</Text>
                            <Text style={styles.issueSubTitelText} allowFontScaling={false}>Engage with creators who Motivate,Educate and Empower you.</Text>
                            <TouchableOpacity style={styles.influencerSkipButton} onPress={() => {
                                this.props.navigation.replace('SayHey')
                            }}>
                                <Text style={styles.influencerSkipText}>Skip</Text>
                            </TouchableOpacity>
                        </View>}
                        style={{
                            alignContent: 'center',
                            alignSelf: 'center',
                            marginBottom: 10,
                            marginTop: -60,
                        }} ListFooterComponent={<TouchableOpacity style={styles.influanceLoginButton} onPress={() => {
                            this.props.navigation.replace('WelcomeTo')
                        }}>
                            <Image style={styles.skipImage} resizeMode={'contain'} source={require('../../../assets/icons/ic_arrow_left.png')} />
                        </TouchableOpacity>} />
                </View>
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