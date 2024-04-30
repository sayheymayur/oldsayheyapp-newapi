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
    KeyboardAvoidingView
} from "react-native";
import { Paragraph, Dialog, Portal, Provider, RadioButton } from 'react-native-paper';
import axios from 'axios';
import ScreenAnalytics from '../../data/ScreenAnalytics';
import common from "../../data/common";
import ProgressDialog from '../../component/progress_dialog';
import Header from '../../component/header';
import styles from './style';
const { width, height } = Dimensions.get('window');

export default class UserLogin extends React.Component {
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
        };
    }

    componentDidMount() {
        
       ScreenAnalytics("UserLogin");

        this.setState({
            // mobileNumber: this.props.route.params.mobileNumber,
            // data: this.props.route.params.data,
        })
    }

    handlePassword = (password) => {
        let newState = {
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

    validUserLogin() {
        // this.props.navigation.navigate('AboutMe', {
        //     mobileNumber: this.state.mobileNumber,
        // });
        if (this.state.userName === '') {
            this.setState({
                isUserNameError: true
            })
        } else if (this.state.password === '') {
            this.setState({
                isUserNameError: false,
                isUserPasswordError: true
            })
        } else if (this.state.password.length < 6) {
            this.setState({
                isUserNameError: false,
                isUserPasswordError: true
            })
        } else {
            this.showAlert();
            const params = JSON.stringify({
                // "UserId": 0,
                "userName": this.state.userName,
                "password": this.state.password,
            });
            axios.post(`${common.getURL()}sayhey/validateAccount`, params, {
                "headers": {
                    "content-type": "application/json",
                },
            }).then(res => {
                if (res.data.success === true) {
                    AsyncStorage.setItem('accessToken', res.data.data);
                    this.props.navigation.replace('SayHey');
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
        const { showAlert, isPolicyDialog, userName, password, isUserNameError, isUserPasswordError, showPassword } = this.state;
        return (
            <ImageBackground style={styles.safeAreaViewConainer}>
                <StatusBar backgroundColor={'#3229BF'} hidden />
                <Image style={styles.logoImage} resizeMode='contain' source={require('../../../assets/icons/splash_logo.png')} />
                <Text style={styles.userLoginTitelText} allowFontScaling={false}>Login</Text>
                <ScrollView showsVerticalScrollIndicator={false}>
                    <View style={styles.userNameViewError}>
                        <View style={styles.userRegisterView}>
                            <TextInput
                                placeholder='User Name'
                                inlineImagePadding={100}
                                value={userName}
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
                        {isUserNameError && <Text style={styles.validPostcode} allowFontScaling={false}>Enter User Name(Xyz001)</Text>}
                    </View>
                    <View style={styles.userNameViewError}>
                        <View style={styles.userPassword}>
                            <TextInput
                                placeholder="Password"
                                inlineImagePadding={100}
                                keyboardType="default"
                                value={password}
                                keyboardAppearance="default"
                                fontFamily='Nunito-Regular'
                                underlineColorAndroid="transparent"
                                activeUnderlineColor="#0000000"
                                placeholderTextColor="#8A8A8A"
                                secureTextEntry={showPassword}
                                onChangeText={this.handlePassword}
                                password={true}
                                style={styles.userMobileRegisterTextInput}
                                allowFontScaling={false}
                            ></TextInput>
                            <TouchableOpacity onPress={() => {
                                this._changeIcon();
                            }}>
                                <Image style={{ width: 20, height: 20, marginRight: 10, }}
                                    source={showPassword === true ? require('../../../assets/icons/ic_pwd_hidden.png') : require('../../../assets/icons/ic_pwd_show.png')} // onPress={() => this._changeIcon()} 
                                />
                            </TouchableOpacity>
                        </View>
                        {isUserPasswordError === true ? <Text style={styles.validPostcode} allowFontScaling={false}>Enter minimum 6 character password</Text> : null}
                    </View>
                    <View style={styles.forgotView}>
                        <TouchableOpacity onPress={() => {
                            this.props.navigation.navigate('ForgotPassword')
                        }}>
                            <Text style={styles.forgotTextTeg} allowFontScaling={false}>Forgot Password?</Text>
                        </TouchableOpacity>
                    </View>
                    <View>
                        <TouchableOpacity activeOpacity={.8} style={styles.loginButton1} onPress={() => {
                            this.validUserLogin();
                        }}>
                            <Text style={styles.loginButtonText} allowFontScaling={false}>Login</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.existUserButton} onPress={() => {
                            this.props.navigation.replace("UserMobileRegister")
                        }}>
                            <Text style={styles.loginWithUserNameText} allowFontScaling={false}>Login using mobile number?</Text>
                        </TouchableOpacity>
                    </View>
                </ScrollView>
                {Platform.OS == 'ios' && <KeyboardAvoidingView behavior={'padding'} />}
                {showAlert &&
                    <ProgressDialog
                        onDismiss={() => {
                            this.setState({ showAlert: false, })
                        }} color={'white'} />
                }
            </ImageBackground>
        )
    }
}