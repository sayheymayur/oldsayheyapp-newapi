import 'react-native-gesture-handler';
import React from "react";
import {
    SafeAreaView,
    Platform,
    Text,
    Dimensions,
    BackHandler,
} from "react-native";
import AsyncStorage from '@react-native-async-storage/async-storage';
const { width, height } = Dimensions.get('window');

export default class CommingSoon extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
        };
        this.back_Button_Press = this.back_Button_Press.bind(this);
    }

    componentDidMount() {
        BackHandler.addEventListener('hardwareBackPress', this.back_Button_Press);
    }

    componentWillUnmount() {
        BackHandler.removeEventListener('hardwareBackPress', this.back_Button_Press);
    }

    back_Button_Press = () => {
        this.props.navigation.replace('SayHey')
        return true;
    }

    render() {
        return (
            <SafeAreaView style={{
                flex: 1,
                backgroundColor: '#fff',
                justifyContent: 'center'
            }}>
                <Text style={{
                    fontFamily: 'OpenSans-Bold',
                    color: "#000",
                    fontSize: 20,
                    textAlign: "center",
                }}>Comming Soon...</Text>
            </SafeAreaView>
        )
    }
}