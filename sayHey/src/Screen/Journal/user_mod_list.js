import 'react-native-gesture-handler';
import React from "react";
import {
    View,
    ImageBackground,
    Platform,
    Text,
    Image,
    TouchableOpacity,
    Alert,
    SafeAreaView,
    Dimensions,
    BackHandler,
    StatusBar,
    ScrollView,
    FlatList,
    TextInput,
    ToastAndroid,
    AlertIOS
} from "react-native";
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import { NavigationAction, CommonActions } from "@react-navigation/native";
import ScreenAnalytics from '../../data/ScreenAnalytics';
import common from "../../data/common";
import ProgressDialog from '../../component/progress_dialog';
import styles from "./style";

const { width, height } = Dimensions.get('window');

export default class UserMoodList extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            showAlert: false,
            sessionId: '',
            userMoodList: [],

        };
        this.back_Button_Press = this.back_Button_Press.bind(this);
    }

    componentDidMount() {

       ScreenAnalytics("UserMoodList");

        BackHandler.addEventListener('hardwareBackPress', this.back_Button_Press);
        AsyncStorage.getItem('accessToken').then(session => {
            this.setState({
                sessionId: session,
            });
            this.getUserMoodDataList(session)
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
        // const popAction = StackActions.pop({ n: 1 });
        this.props.navigation.dispatch(CommonActions.goBack());
        // this.props.navigation.goBack(null);
        return true;
    }

    getUserMoodDataList(session) {
        this.showAlert();
        axios.get(`${common.getURL()}sayhey/getJournalList`, {
            "headers": {
                "content-type": "application/json",
                "Authorization": `Bearer ${session}`,
            },
        }).then(res => {
            if (res.data.success === true) {
                this.setState({
                    userMoodList: res.data.data,
                    showAlert: false
                })
            }
        }).catch(err => {
            // setTimeout(() => { this.hideAlert(); }, 1000);
        })
    }

    renderUserMood = ({ item, index }) => (
        <TouchableOpacity style={styles.moodViewContainer} activeOpacity={.7} onPress={() => {
            this.props.navigation.replace('SaveUserMood', {
                description: item.descriptionList,
                // moodMasterId: item.moodMasterId
            })
        }}>
            <View style={styles.flexView}>
                <Image style={styles.moodImageIcon} resizeMode='contain' source={{ uri: item.imageName }} />
                <Text style={styles.userMoodTitleText}>{item.moodName}</Text>
            </View>
        </TouchableOpacity>
    )

    render() {
        let { userMoodList, showAlert } = this.state;
        return (
            <SafeAreaView style={styles.safeAreaViewConainer}>
                <StatusBar backgroundColor={'#2E1730'} />
                <View style={styles.detailHeaderRowView}>
                    <TouchableOpacity style={styles.openCloseDrawerButton} onPress={() => {
                        this.back_Button_Press()
                    }}>
                        <Image
                            style={styles.backImageTag}
                            source={require('../../../assets/icons/ic_arrow_left.png')}
                            resizeMode={'contain'}
                        />
                    </TouchableOpacity>
                    <Text style={styles.detailTitleText}
                        numberOfLines={1} ellipsizeMode='tail' allowFontScaling={false}>How's your Mood</Text>
                    {showAlert &&
                        <ProgressDialog
                            onDismiss={() => {
                                this.setState({ showAlert: false, })
                            }} color={'#fff'} />
                    }
                </View>
                <View style={styles.userRegisterCardView}>
                    <FlatList
                        data={userMoodList}
                        renderItem={this.renderUserMood}
                        keyExtractor={(item) => `${item.moodMasterId}`}
                        showsVerticalScrollIndicator={false}
                        numColumns={3}
                        windowSize={10}
                        scrollEventThrottle={16}
                        removeClippedSubviews={true}
                        maxToRenderPerBatch={10}
                        updateCellsBatchingPeriod={100}
                        style={{ alignSelf: 'flex-start', width: width, }}
                    />
                </View>
            </SafeAreaView>
        )
    }
}