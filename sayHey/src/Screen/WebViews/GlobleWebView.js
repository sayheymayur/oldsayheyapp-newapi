import React, { Component } from 'react';
import {
  StatusBar,
  View,
  Image,
  BackHandler,
  TouchableOpacity,
} from 'react-native';
import { WebView } from 'react-native-webview';
import styles from './style';

export default class GlobleWebView extends Component {
  constructor(props) {
    super(props);
    this.state = {
      showAlert: false,
    };
    this.back_Button_Press = this.back_Button_Press.bind(this);
  }

  componentDidMount() {
    BackHandler.addEventListener('hardwareBackPress', this.back_Button_Press);
  }

  componentWillUnmount() {
    BackHandler.removeEventListener(
      'hardwareBackPress',
      this.back_Button_Press,
    );
  }

  back_Button_Press = () => {
    this.props.navigation.goBack(null);
    return true;
  };

  render() {
    return (
      <>
        <StatusBar backgroundColor={'#2E1730'} />
        <View style={styles.ViewHeaderContainer}>
          <TouchableOpacity
            onPress={() => {
              this.props.navigation.goBack();
            }}>
            <Image
              style={styles.backImageTag}
              source={require('../../../assets/icons/ic_arrow_left.png')}
              resizeMode={'contain'}
            />
          </TouchableOpacity>

          <View style={styles.logoImageViewStyle}>
            <Image
              style={styles.logoImageStyle}
              resizeMode="contain"
              source={require('../../../assets/icons/splash_logo.png')}
            />
          </View>
        </View>
        <WebView
          originWhitelist={['*']}
          source={{
            uri: this.props.route.params.callToAction,
          }}
          style={{ marginTop: 20 }}
        />
      </>
    );
  }
}
