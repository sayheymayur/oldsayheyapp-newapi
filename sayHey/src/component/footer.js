import React from 'react';
import {
  Modal,
  View,
  ImageBackground,
  Image,
  Text,
  TouchableOpacity,
  Dimensions,
  Platform,
} from 'react-native';
const { width, height } = Dimensions.get('window');
import styles from './style';
import { icons } from '../theme';

const Footer = props => {
  return (
    <View
      style={[
        styles.footerRowView,
        Platform.OS === 'ios' && {
          position: 'absolute',
          top: height - 80,
          // marginBottom: Platform.OS === 'android' && props.clickMenuOption !== 'Community' ? 25 : 0
        },
      ]}>
      <TouchableOpacity
        style={styles.footerTouchButton}
        onPress={props.homeButton}>
        {props.clickMenuOption === 'SayHey' && (
          <View style={styles.lineButtonView} />
        )}
        {props.clickMenuOption === 'SayHey' && (
          <View style={[styles.flexView]} />
        )}
        <Image
          style={[
            styles.footerImageIcon,
            {
              tintColor:
                props.clickMenuOption === 'SayHey' ? '#F5B700' : 'white',
              marginTop: Platform.OS === 'ios' ? 0 : 0,
            },
          ]}
          resizeMode={'contain'}
          source={require('../../assets/icons/ic_home.png')}
        />
        <Text
          style={{
            color: props.clickMenuOption === 'SayHey' ? '#F5B700' : 'white',
            marginTop: 5,
            fontFamily: 'Nunito-Regular',
            fontSize: 12,
          }}
          allowFontScaling={false}>
          Home
        </Text>
        {props.clickMenuOption === 'SayHey' && <View style={styles.flexView} />}
      </TouchableOpacity>
      {/* <TouchableOpacity
        style={styles.footerTouchButton}
        onPress={props.searchButton}>
        {props.clickMenuOption === 'Community' && (
          <View style={styles.lineButtonView} />
        )}
        {props.clickMenuOption === 'Community' && (
          <View style={styles.flexView} />
        )}
        <Image
          style={[
            styles.footerImageIcon,
            {
              tintColor:
                props.clickMenuOption === 'Community' ? '#F5B700' : 'white',
            },
          ]}
          resizeMode={'contain'}
          source={require('../../assets/icons/ic_community.png')}
        />
        <Text
          style={{
            color: props.clickMenuOption === 'Community' ? '#F5B700' : 'white',
            marginTop: 5,
            fontFamily: 'Nunito-Regular',
            fontSize: 12,
          }}
          allowFontScaling={false}>
          Community
        </Text>
        {props.clickMenuOption === 'Community' && (
          <View style={styles.flexView} />
        )}
      </TouchableOpacity> */}
      <TouchableOpacity
        style={styles.footerTouchButton}
        onPress={props.listenerButton}>
        {props.clickMenuOption === 'Listener' && (
          <View style={styles.lineButtonView} />
        )}
        {props.clickMenuOption === 'Listener' && (
          <View style={styles.flexView} />
        )}
        <Image
          style={[
            styles.footerImageIcon,
            {
              tintColor:
                props.clickMenuOption === 'Listener' ? '#F5B700' : 'white',
            },
          ]}
          resizeMode={'contain'}
          source={icons.icListener}
        />
        <Text
          style={{
            color: props.clickMenuOption === 'Listener' ? '#F5B700' : 'white',
            marginTop: 5,
            fontFamily: 'Nunito-Regular',
            fontSize: 12,
          }}
          allowFontScaling={false}>
          Listener
        </Text>
        {props.clickMenuOption === 'Listener' && (
          <View style={styles.flexView} />
        )}
      </TouchableOpacity>
      {/* <TouchableOpacity
        style={styles.footerTouchButton}
        onPress={props.sharePostButton}>
        {props.clickMenuOption === 'Jasgon' && (
          <View style={styles.lineButtonView} />
        )}
        {props.clickMenuOption === 'Jasgon' && <View style={styles.flexView} />}
        <Image
          style={[
            styles.footerImageIcon,
            {
              tintColor:
                props.clickMenuOption === 'Jasgon' ? '#F5B700' : 'white',
            },
          ]}
          resizeMode={'contain'}
          source={require('../../assets/icons/ic_jasgon.png')}
        />
        <Text
          style={{
            color: props.clickMenuOption === 'Jasgon' ? '#F5B700' : 'white',
            marginTop: 5,
            fontFamily: 'Nunito-Regular',
            fontSize: 12,
          }}
          allowFontScaling={false}>
          Learn
        </Text>
        {props.clickMenuOption === 'Jasgon' && <View style={styles.flexView} />}
      </TouchableOpacity> */}
      <TouchableOpacity
        style={styles.footerTouchButton}
        onPress={props.fourmButton}>
        {props.clickMenuOption === 'Journal' && (
          <View style={styles.lineButtonView} />
        )}
        {props.clickMenuOption === 'Journal' && (
          <View style={styles.flexView} />
        )}
        <Image
          style={[
            styles.footerImageIcon,
            {
              tintColor:
                props.clickMenuOption === 'Journal' ? '#F5B700' : 'white',
            },
          ]}
          resizeMode={'contain'}
          source={require('../../assets/icons/ic_journal.png')}
        />
        <Text
          style={{
            color: props.clickMenuOption === 'Journal' ? '#F5B700' : 'white',
            marginTop: 5,
            fontFamily: 'Nunito-Regular',
            fontSize: 12,
          }}
          allowFontScaling={false}>
          Journal
        </Text>
        {props.clickMenuOption === 'Journal' && (
          <View style={styles.flexView} />
        )}
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.footerTouchButton}
        onPress={props.ProfileButton}>
        {props.clickMenuOption === 'Profile' && (
          <View style={styles.lineButtonView} />
        )}
        {props.clickMenuOption === 'Profile' && (
          <View style={styles.flexView} />
        )}
        <Image
          style={[
            styles.footerImageIcon,
            {
              tintColor:
                props.clickMenuOption === 'Profile' ? '#F5B700' : 'white',
            },
          ]}
          resizeMode={'contain'}
          source={require('../../assets/icons/ic_view_profile_down.png')}
        />
        <Text
          style={{
            color: props.clickMenuOption === 'Profile' ? '#F5B700' : 'white',
            marginTop: 5,
            fontFamily: 'Nunito-Regular',
            fontSize: 12,
          }}
          allowFontScaling={false}>
          Profile
        </Text>
        {props.clickMenuOption === 'Profile' && (
          <View style={styles.flexView} />
        )}
      </TouchableOpacity>
      {/* <TouchableOpacity style={styles.footerTouchButton} onPress={props.profileButton}>
                <Image style={styles.footerProfileImageIcon} resizeMode={'contain'} source={props.imageSource === '' ? require('../../assets/icons/ic_user_circle.png') : { uri: props.imageSource }} />
            </TouchableOpacity> */}
    </View>
  );
};
export default Footer;
