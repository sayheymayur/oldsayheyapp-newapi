import React, { Component } from 'react';
import {
  View,
  Image,
  Text,
  ActivityIndicator,
  Dimensions,
  TouchableOpacity,
  ImageBackground,
} from 'react-native';
import Video from 'react-native-video';
// import Ionicons from 'react-native-vector-icons/Ionicons'
import styles from '../Screen/Home/style';

const { width, height } = Dimensions.get('window');

export default class AvView extends React.Component {
  state = {
    rate: 1,
    volume: 1,
    muted: true,
    resizeMode: 'contain',
    duration: 0.0,
    currentTime: 0.0,
    controls: false,
    paused: this.props.isVideoPlay,
    skin: 'custom',
    ignoreSilentSwitch: null,
    isBuffering: false,
    imageHeight: 0,
    opacity: 0,
    isReplay: false,
    poster: this.props.poster,
    screenWidth: width,
  };

  constructor(props) {
    super(props);
    this.onLoad = this.onLoad.bind(this);
    this.onProgress = this.onProgress.bind(this);
    this.onBuffer = this.onBuffer.bind(this);
  }

  componentWillMount() {
    if (this.props.type === 'image') {
      Image.getSize(this.props.source, (w, h) => {
        this.setState({ imageHeight: Math.floor(h * (width / w)) });
      });
    }
  }

  onLoad(data) {
    const { width, height } = data.naturalSize;
    const heightScaled = height * (this.state.screenWidth / width);

    this.setState({
      duration: data.duration,
      opacity: 0,
      isReplay: false,
      screenWidth: heightScaled,
    });
  }

  onLoadStart = data => {
    // const { width, height } = data.naturalSize;
    // const heightScaled = height * (this.state.screenWidth / width);

    this.setState({ duration: data.duration, opacity: 1 });
  };

  onProgress(data) {
    this.setState({ currentTime: data.currentTime, poster: this.props.poster });
  }

  onBuffer({ isBuffering }) {
    this.setState({ isBuffering, poster: this.props.poster });
  }

  render() {
    let { isReplay, paused, poster } = this.state;
    if (this.props.type === 'image') {
      return (
        // <View style={{backgroundColor:'black', alignSelf: 'center', alignItems: 'center', justifyContent: 'center', alignContent: 'center' }}>
        <Image
          source={{ uri: this.props.source }}
          style={{
            width: width - 20,
            overflow: 'hidden',
            height: width,
            alignSelf: 'center',
            alignItems: 'center',
            justifyContent: 'center',
            alignContent: 'center',
          }}
          // style={{ width, height: this.state.imageHeight, alignSelf: 'center', alignItems: 'center', justifyContent: 'center', alignContent: 'center' }}
          resizeMode={'contain'}
        />
        // </View>
      );
    }
    return (
      <ImageBackground
        // activeOpacity={0.8}
        style={{
          width: width - 20,
          height: width,
          borderRadius: 10,
          backgroundColor: 'white',
          marginTop: this.props.description === '' ? 10 : 0,
        }}>
        <Video
          source={{ uri: this.props.source }}
          style={{
            width: width - 20,
            height: paused ? width - 5 : width,
            borderRadius: 10,
          }}
          rate={this.state.rate}
          paused={paused}
          volume={this.state.volume}
          muted={this.state.muted}
          ignoreSilentSwitch={this.state.ignoreSilentSwitch}
          resizeMode={'cover'}
          onLoad={this.onLoad}
          onLoadStart={this.onLoadStart}
          onBuffer={this.onBuffer}
          onProgress={this.onProgress}
          onEnd={data =>
            this.setState({
              isReplay: true,
              poster: this.props.poster,
              paused: !this.state.paused,
              //     paused: !this.state.paused,
            })
          }
          repeat={false}
          poster={poster}
        />
        <TouchableOpacity
          style={[
            styles.videoMuteButton,
            {
              marginTop: width - 60,
            },
          ]}
          onPress={() => {
            this.setState({ muted: !this.state.muted });
          }}>
          {this.state.muted === true ? (
            <Image
              style={styles.videoMuteImage}
              resizeMode={'contain'}
              source={require('../../assets/icons/ic_mute_video.png')}
            />
          ) : (
            <Image
              style={styles.videoMuteImage}
              resizeMode={'contain'}
              source={require('../../assets/icons/ic_unmute_video.png')}
            />
          )}
        </TouchableOpacity>
        <ActivityIndicator
          animating
          size="large"
          color={'black'}
          style={[
            {
              position: 'absolute',
              alignContent: 'center',
              alignItems: 'center',
              alignSelf: 'center',
              top: width / 2,
              left: 70,
              right: 70,
              height: 50,
            },
            { opacity: this.state.opacity },
          ]}
        />
        {isReplay && (
          <TouchableOpacity
            activeOpacity={0.8}
            style={[
              styles.videoRepeatButton,
              {
                height: width / 7.5,
              },
            ]}
            onPress={() => {
              this.setState({
                paused: !this.state.paused,
                isReplay: false,
              });
            }}>
            <Image
              style={styles.videoRepeatImage}
              resizeMode={'contain'}
              source={require('../../assets/icons/ic_video_replay.png')}
            />
          </TouchableOpacity>
        )}
      </ImageBackground>
    );
  }
}
