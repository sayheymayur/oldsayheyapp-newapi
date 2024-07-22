import 'react-native-gesture-handler';
import React from "react";
import {
    SafeAreaView,
    Platform,
    Text,
    AsyncStorage,
    Dimensions,
    StatusBar,
    Image,
    TouchableOpacity,
    ImageBackground,
    View,
    TextInput,
    ScrollView,
    Alert,
    PermissionsAndroid,
    Linking,
    KeyboardAvoidingView,
} from "react-native";
import { Paragraph, Dialog, Portal, Provider, RadioButton } from 'react-native-paper';
import SwipeUpDownModal from 'react-native-swipe-modal-up-down';
import axios from 'axios';
import Geolocation from '@react-native-community/geolocation';
import ScreenAnalytics from '../../data/ScreenAnalytics';
import common from "../../data/common";
import ProgressDialog from '../../component/progress_dialog';
import styles from './StyleRegistration';
import { uniqueNamesGenerator, adjectives, colors, animals, names, starWars } from 'unique-names-generator';

const { width, height } = Dimensions.get('window');
const generateUsername = () => {
    const username = uniqueNamesGenerator({
        dictionaries: [names,],
        length: 1,
        separator: '-',
    });
    console.log("username", username)
    return username;
};


export default class UserRegistration extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            mobileNumber: '',
            data: 0,
            userName: '',
            showAlert: false,
            password: '',
            showPassword: true,
            isCheckPolicy: false,
            isCheckPolicyError: false,
            isPolicyDialog: false,
            isUserNameError: false,
            isUserPasswordError: false,
            latitude: '',
            longitude: '',
            watchID: '',
            isOpenPermissionDailog: false,
            policyData: '',
            isUserInfoDailog: false
        };
    }

    componentDidMount() {

        ScreenAnalytics("UserRegistration");

        this.setState({
            // mobileNumber: '8934971231',
            // data: '8934971231',
            mobileNumber: this.props.route.params.mobileNumber,
            data: this.props.route.params.data,
        })
        this.getPolicies();
        AsyncStorage.getItem('latitude').then(latitude => {
            if (latitude === '' || latitude === null) {
                this.setState({
                    isOpenPermissionDailog: false
                    // isOpenPermissionDailog: true
                })
            } else {
                this.requestLocationPermission();
                return () => {
                    Geolocation.clearWatch(this.state.watchID);
                };
            }
        });

        this.userNameGenerateAPI()
    }


    requestLocationPermission = async () => {
        if (Platform.OS === 'ios') {
            this.getOneTimeLocation();
            this.subscribeLocationLocation();
        } else {
            try {
                const granted = await PermissionsAndroid.request(
                    PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
                    {
                        title: 'Location Access Required',
                        message: 'This App needs to Access your location',
                    },
                );
                if (granted === PermissionsAndroid.RESULTS.GRANTED) {
                    //To Check, If Permission is granted
                    this.getOneTimeLocation();
                    this.subscribeLocationLocation();
                } else {
                    // setLocationStatus('Permission Denied');
                }
            } catch (err) {
                console.warn(err);
            }
        }
    };

    getOneTimeLocation = () => {
        // setLocationStatus('Getting Location ...');
        Geolocation.getCurrentPosition(
            //Will give you the current location
            (position) => {
                // setLocationStatus('You are Here');

                //getting the Longitude from the location json
                const currentLongitude =
                    JSON.stringify(position.coords.longitude);

                //getting the Latitude from the location json
                const currentLatitude =
                    JSON.stringify(position.coords.latitude);

                //Setting Longitude state
                this.setState({
                    latitude: currentLongitude,
                    longitude: currentLatitude,
                    isOpenPermissionDailog: false
                })
                AsyncStorage.setItem('latitude', currentLongitude.toString());
                AsyncStorage.setItem('longitude', currentLatitude.toString());
            },
            (error) => {
                // setLocationStatus(error.message);
            },
            {
                enableHighAccuracy: false,
                timeout: 30000,
                maximumAge: 1000
            },
        );
    };

    subscribeLocationLocation = () => {
        this.state.watchID = Geolocation.watchPosition(
            (position) => {
                // setLocationStatus('You are Here');
                //Will give you the location on location change
                const currentLongitude = JSON.stringify(position.coords.longitude);
                //getting the Longitude from the location json
                const currentLatitude = JSON.stringify(position.coords.latitude);
                //getting the Latitude from the location json
                this.setState({
                    latitude: currentLongitude,
                    longitude: currentLatitude,
                    isOpenPermissionDailog: false
                })
                AsyncStorage.setItem('latitude', currentLongitude.toString());
                AsyncStorage.setItem('longitude', currentLatitude.toString());
            },
            (error) => {
                // setLocationStatus(error.message);
            },
            { enableHighAccuracy: false, maximumAge: 1000 }
        );
    };

    handlePassword = (password) => {
        let newState = {
            icEye: this.state.icEye,
            showPassword: this.state.showPassword,
            password: password
        }
        this.setState(newState);
        // this.props.callback(password); // used to return the value of the password to the caller class, skip this if you are creating this view in the caller class itself
    };

    _changeIcon = () => {
        let newState;
        if (this.state.showPassword) {
            newState = {
                showPassword: false,
                password: this.state.password
            }
        } else {
            newState = {
                showPassword: true,
                password: this.state.password
            }
        }
        // set new state value
        this.setState(newState)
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

    closeUserInfoDailog() {
        this.setState({
            isUserInfoDailog: false
        })
    }

    getPolicies() {
        // this.showAlert();
        axios.get(`${common.getURL()}sayhey/getTermsCondition`, {
            "headers": {
                "content-type": "application/json",
            },
        }).then(res => {
            if (res.data.success === true) {
                this.setState({
                    policyData: res.data.data,
                })
                // setTimeout(() => { this.hideAlert(); }, 1000);
            }
        }).catch(err => {
            // setTimeout(() => { this.hideAlert(); }, 1000);
        })
    }

    closeShowPolicyDailog() {
        this.setState({
            isPolicyDialog: false
        })
    }


    // Random userName Generate API call Function
    userNameGenerateAPI() {
        this.setState({ userName: generateUsername() })

        // axios.get(`${common.getURL()}sayhey/generateRandomUsername`, {
        //     "headers": {
        //         "content-type": "application/json",
        //     },
        // }).then(res => {
        //     //console.log("userName Response ----",res.data )

        //     this.setState({ userName: res.data })
        //     setTimeout(() => { this.hideAlert(); }, 1000);

        // }).catch(err => {
        //     setTimeout(() => { this.hideAlert(); }, 1000);
        //     Alert.alert(
        //         "Error",
        //         err.response.data.message,
        //         [
        //             { text: "OK", onPress: () => null }
        //         ],
        //         { cancelable: false }
        //     );
        // })
    }


    userRegister() {
        // this.props.navigation.navigate('AboutMe', {
        //     mobileNumber: this.state.mobileNumber,
        // });
        if (this.state.userName === '') {
            this.setState({
                isUserNameError: true
            })
            // } else if (this.state.password === '') {
            //     this.setState({
            //         isUserNameError: false,
            //         isUserPasswordError: true
            //     })
            // } else if (this.state.password.length < 6) {
            //     this.setState({
            //         isUserNameError: false,
            //         isUserPasswordError: true
            //     })
            // } else if (this.state.isCheckPolicy === false) {
            //     this.setState({
            //         isCheckPolicyError: true,
            //         isUserNameError: false,
            //         isUserPasswordError: false
            //     })
        } else {
            this.showAlert();
            const params = JSON.stringify({
                // "UserId": 0,
                "userName": this.state.userName,
                "password": this.state.password,
                "mobileNo": this.state.mobileNumber,
                "Latitude": this.state.latitude,
                "Longitude": this.state.longitude,
            });
            axios.post(`${common.getURL()}sayhey/register`, params, {
                "headers": {
                    "content-type": "application/json",
                },
            }).then(res => {
                if (res.data.success === true) {
                    AsyncStorage.setItem('accessToken', res.data.data);
                    this.props.navigation.navigate('AboutMe', {
                        mobileNumber: this.state.mobileNumber,
                        userName: this.state.userName
                    });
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
    }



    render() {
        const { showAlert, isPolicyDialog, isOpenPermissionDailog, policyData, isUserInfoDailog } = this.state;
        return (
            <SafeAreaView style={styles.safeAreaViewConainer}>
                <StatusBar backgroundColor={'#2E1730'} />
                <View style={{ paddingHorizontal: "5%" }}>


                    <Image style={styles.logoImage} resizeMode='contain' source={require('../../../assets/icons/splash_logo.png')} />
                    <Text style={styles.userRegisterTitelText} allowFontScaling={false}>Here’s your nickname</Text>
                    <Text style={styles.userRegisterSubTitelText} allowFontScaling={false}>don’t worry you wont get stuck to this for lifetime</Text>
                </View>
                {/* <Text style={styles.userRegisterSubTitelText} allowFontScaling={false}>The username you create will be displayed to other users. Your username can also be anonymous. Other details shared by you will be safe with us and will not be shared to other user</Text> */}
                <View>


                    <View style={styles.userNameViewError}>

                        <View style={styles.userRegisterView}>

                            <TextInput
                                placeholder='User Name'
                                inlineImagePadding={100}
                                value={this.state.userName}
                                keyboardType="default"
                                fontFamily='Nunito-Regular'
                                underlineColor='transparent'
                                activeUnderlineColor="#0000000"
                                placeholderTextColor="#8A8A8A"
                                onChangeText={(text) => this.setState({ userName: text })}
                                style={styles.userMobileRegisterTextInput}
                                allowFontScaling={false}
                            />

                        </View>

                        {/* <TouchableOpacity activeOpacity={.8} onPress={() => {
                            this.setState({
                                isUserInfoDailog: true
                            })
                        }}>
                            <Image resizeMode='contain' style={styles.userInfoImage} source={require('../../../assets/icons/ic_user_info.png')} />
                        </TouchableOpacity> */}



                        <TouchableOpacity style={styles.refIconTouchableStyle}
                            onPress={() => { this.userNameGenerateAPI() }}>


                            <Image resizeMode='contain' style={styles.refIconStyle} source={require('../../../assets/icons/ic_refresh.png')} />
                        </TouchableOpacity>


                    </View>
                    {this.state.isUserNameError === true ? <Text style={styles.validPostcode} allowFontScaling={false}>Enter User Name(Xyz001)</Text> : null}
                </View>

                {/* <View style={styles.userNameViewError}>
                    <View style={styles.userPassword}>
                        <TextInput
                            placeholder="Password"
                            inlineImagePadding={100}
                            keyboardType="default"
                            value={this.state.password}
                            keyboardAppearance="default"
                            fontFamily='Nunito-Regular'
                            underlineColorAndroid="transparent"
                            activeUnderlineColor="#0000000"
                            placeholderTextColor="#8A8A8A"
                            secureTextEntry={this.state.showPassword}
                            onChangeText={this.handlePassword}
                            password={true}
                            style={styles.userMobileRegisterTextInput}
                            allowFontScaling={false}
                        ></TextInput>
                        <TouchableOpacity onPress={() => {
                            this._changeIcon();
                        }}>
                            <Image style={{ width: 20, height: 20, marginRight: 10, }}
                                source={this.state.showPassword === true ? require('../../../assets/icons/ic_pwd_hidden.png') : require('../../../assets/icons/ic_pwd_show.png')} // onPress={() => this._changeIcon()} 
                            />
                        </TouchableOpacity>
                    </View>
                    {this.state.isUserPasswordError === true ? <Text style={styles.validPostcode} allowFontScaling={false}>Enter minimum 6 character password</Text> : null}
                </View> */}

                {/* <View style={styles.userNameViewError}>
                    <View style={{
                        flexDirection: 'row',
                        marginTop: 20, marginBottom: 20, alignContent: 'center',
                        width: width - 50,
                        justifyContent: 'flex-start', alignItems: 'center', alignSelf: 'center'
                    }}>
                        <TouchableOpacity onPress={() => {
                            this.setState({
                                isCheckPolicy: this.state.isCheckPolicy === true ? false : true,
                                // isPolicyDialog: this.state.isCheckPolicy === false && true
                            })

                        }}>
                            <Image style={{ width: 40, height: 40, alignContent: 'center', alignItems: 'center', alignSelf: 'center', justifyContent: 'center', tintColor: 'white' }} resizeMode='contain' source={this.state.isCheckPolicy === false ? require('../../../assets/icons/ic_uncheck_box.png') : require('../../../assets/icons/ic_check_box.png')} />
                        </TouchableOpacity>
                        <Text style={styles.policyTextTeg} allowFontScaling={false} onPress={() => {
                            Linking.openURL('https://admin.sayhey.co.in/privacy')
                        }}>By creating an account, you agree to our{'\n'} <Text style={styles.termsConditionTextTeg}>terms and conditions.</Text></Text>
                    </View>
                    {this.state.isCheckPolicyError === true ? <Text style={styles.validPostcode} allowFontScaling={false}>Please confirm terms and condition</Text> : null}
                </View> */}

                <View style={styles.btnViewStyle}>

                    <TouchableOpacity style={styles.yesBtnTouchableStyle} onPress={() => {
                        this.userRegister();
                    }}>
                        <Text style={styles.loginButtonText} allowFontScaling={false}>Yes, I like it</Text>
                    </TouchableOpacity>

                </View>

                {Platform.OS == 'ios' && <KeyboardAvoidingView behavior={'padding'} />}
                {showAlert &&
                    <ProgressDialog
                        onDismiss={() => {
                            this.setState({ showAlert: false, })
                        }} color={'white'} />
                }

                <SwipeUpDownModal
                    modalVisible={isPolicyDialog}
                    // PressToanimate={true}
                    PressToanimate={false}
                    onRequestClose={() => {
                        this.closeShowPolicyDailog();
                    }}
                    // DisableHandAnimation={false}
                    ContentModal={
                        <TouchableOpacity activeOpacity={1} style={styles.containerContent} onPress={() => {
                            this.closeShowPolicyDailog();
                        }}>
                            <View style={styles.flexView} />
                            <ScrollView style={styles.columnScrollView}>
                                <View style={styles.dailogRowView}>
                                    <Text style={styles.dailogTitleText}
                                        ellipsizeMode='tail' allowFontScaling={false}>Privacy Guidelines</Text>
                                </View>
                                <Text style={styles.dailogDataText}
                                    allowFontScaling={false}>{policyData}</Text>
                                <View style={styles.dailogAcceptRowView}>
                                    {/* <TouchableOpacity style={styles.locationDenyButton} onPress={() => {
                                                this.setState({
                                                    isPolicyDialog: false,
                                                    isCheckPolicy: false
                                                })
                                            }}>
                                                <Text style={styles.locationDeclineText} allowFontScaling={false}>desline</Text>
                                            </TouchableOpacity> */}
                                    <TouchableOpacity style={styles.privaryButton} onPress={() => {
                                        this.setState({
                                            isPolicyDialog: false,
                                            isCheckPolicy: true
                                        })
                                    }}>
                                        <Text style={styles.locationAllowText} allowFontScaling={false}>Accept</Text>
                                    </TouchableOpacity>
                                </View>
                            </ScrollView>
                        </TouchableOpacity>
                    }
                    ContentModalStyle={styles.Modal}
                    onClose={() => {
                        this.closeShowPolicyDailog();
                    }} />

                {isOpenPermissionDailog &&
                    <View style={styles.dailogContainer}>
                        <Provider>
                            <Portal>
                                <Dialog visible={true}
                                    style={{ backgroundColor: 'white' }}
                                    dismissable={true}>
                                    <Dialog.Content>
                                        <View>
                                            <Image style={styles.dailogLogoImageMessage} resizeMode={'contain'} source={require('../../../assets/icons/ic_location_bg.png')} />
                                            <Text style={styles.locationDailogTitleText}
                                                ellipsizeMode='tail' allowFontScaling={false}>Allow Your Location
                                            </Text>
                                            <Text style={styles.locationDailogSubTitleText}
                                                allowFontScaling={false}>Allow <Text style={{ fontFamily: 'Nunito-SemiBold', }}>Finding Current Location</Text> to access this device's location?
                                            </Text>
                                            <TouchableOpacity style={styles.locationAllowButton} onPress={() => {
                                                this.requestLocationPermission()
                                            }}>
                                                <Text style={styles.locationAllowText} allowFontScaling={false}>Allow</Text>
                                            </TouchableOpacity>
                                            <TouchableOpacity style={styles.locationDenyButton} onPress={() => {
                                                this.setState({
                                                    isOpenPermissionDailog: false,
                                                })
                                            }}>
                                                <Text style={styles.locationDeclineText} allowFontScaling={false}>Deny</Text>
                                            </TouchableOpacity>
                                        </View>
                                    </Dialog.Content>
                                </Dialog>
                            </Portal>
                        </Provider>
                    </View>}

                {isUserInfoDailog &&
                    <View style={styles.dailogContainer}>
                        <Provider>
                            <Portal>
                                <Dialog visible={true}
                                    style={{ backgroundColor: 'white' }}
                                    dismissable={true}>
                                    <Dialog.Content>
                                        <View>
                                            <Text style={styles.locationDailogTitleText} ellipsizeMode='tail' allowFontScaling={false}>Privacy Information</Text>
                                            <Text style={styles.locationDailogSubTitleText} allowFontScaling={false}>The username you create will be displayed to other users. Your username can also be anonymous. Other details shared by you will be safe with us and will not be shared to other user</Text>
                                            <TouchableOpacity style={styles.locationAllowButton} onPress={() => {
                                                this.closeUserInfoDailog()
                                            }}>
                                                <Text style={styles.locationAllowText} allowFontScaling={false}>Close</Text>
                                            </TouchableOpacity>
                                        </View>
                                    </Dialog.Content>
                                </Dialog>
                            </Portal>
                        </Provider>
                    </View>}
            </SafeAreaView>
        )
    }
}