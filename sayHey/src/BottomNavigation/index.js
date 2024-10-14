import React, { useState, useEffect } from 'react';
import {
  View,
  Image,
  Text,
  Dimensions,
  Platform,
  StyleSheet,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import {
  icons,
  fontName,
  fontSize,
  colorName,
  commonText,
  screenName,
} from '../theme';
import { AsynstorageKey } from '../services';

const Tab = createBottomTabNavigator();

const screenWidth = Dimensions.get('screen').width;

import Dashboard from '../Screen/Home/dashboard';
import ListenerScreen from '../agora/ListenerScreen';
import JournalDashboard from '../Screen/Journal/journal_dashboard';
import ProileSetting from '../Screen/Profile/profile_setting';
import UserMobileRegister from '../Screen/UserRegister/user_mobile';
import LrCallsListScreen from '../Screen/ChatsAndCalls/LrCallsListScreen';
import ListenerScreenChat from '../Screen/ListenerScreenChat';
import EditProfile from '../Screen/Profile/edit_profile';
import AboutMe from '../Screen/UserRegister/about_me';
import UserRegistration from '../Screen/UserRegister/user_registration';
import database from '@react-native-firebase/database';
import Loader from '../component/common/Loader';

var BottomBar_Icon_height_width = 20;

const BottomNavigation = props => {
  const [_userToken, _setUserToken] = useState('');
  const [_remoteConfig, _setRemoteConfig] = useState(null);

  useEffect(() => {
    const remoteConfigRef = database().ref('/remote-config');
    remoteConfigRef.on('value', snapshot => {
      const data = snapshot.val();
      _setRemoteConfig(data);
    });
    GetLocalData(props.route.params?.walletNavigation);
  }, []);

  // ================================== GetLocalData Function ==================================
  // get user Local Data function

  const GetLocalData = async walletNavigation => {
    try {
      const _userToken = await AsyncStorage.getItem('accessToken');
      _setUserToken(await AsyncStorage.getItem(AsynstorageKey.userToken));
      // console.log(
      //   'AsynstorageKey.userToken---',
      //   await AsyncStorage.getItem(AsynstorageKey.userToken),
      // );

      // setTimeout(() => {
      //   if (walletNavigation == 1) {
      //     props.navigation.navigate(screenName.WalletScreen);
      //   }
      // }, 2000);
      // let config = await AsyncStorage.getItem('remoteconfig');
      // let objConfig = JSON.parse(config);
      // console.log('remoteConfig',objConfig)
      // _setRemoteConfig(objConfig);
    } catch (e) {
      // error reading value
    }
  };

  if (!_remoteConfig) return <Loader />;
  else
    return (
      <Tab.Navigator
        screenOptions={{
          tabBarActiveTintColor: colorName.yellowColor,
          tabBarInactiveTintColor: colorName.activeBtmColor,
          tabBarActiveBackgroundColor: colorName.primaryColor,
          tabBarInactiveBackgroundColor: colorName.primaryColor,
          tabBarShowLabel: false,
          tabBarStyle: {
            height: Platform.OS == 'ios' ? '10%' : '8%',
          },
        }}>
        {_remoteConfig?.community && (
          <Tab.Screen
            name={'SayHey'}
            options={{
              headerShown: false,
              tabBarLabel: 'Home',
              tabBarIcon: ({ color, size }) => (
                <CustomIcon color={color} icon={icons.icHome} title={'Home'} />
              ),
            }}
            component={Dashboard}
          />
        )}

        {_remoteConfig?.chat && (
          <Tab.Screen
            name={'Chats'}
            options={{
              headerShown: false,
              tabBarLabel: 'Chats',
              tabBarIcon: ({ color, size }) => (
                <CustomIcon
                  color={color}
                  icon={icons.icChatTab}
                  title={'Chats'}
                />
              ),
            }}
            component={
              _userToken == null ? UserMobileRegister : ListenerScreenChat
            }
          />
        )}

        <Tab.Screen
          name={screenName.ListenerScreen}
          options={{
            headerShown: false,
            tabBarLabel: 'Calls',
            tabBarIcon: ({ color, size }) => (
              <CustomIcon
                color={color}
                icon={icons.icCallTab}
                title={'Calls'}
              />
            ),
          }}
          component={_userToken == null ? UserMobileRegister : ListenerScreen}
        />

        <Tab.Screen
          name={'JournalDashboard'}
          options={{
            headerShown: false,
            tabBarLabel: 'Journal',
            tabBarIcon: ({ color, size }) => (
              <CustomIcon
                color={color}
                icon={icons.icJournal}
                title={'Journal'}
              />
            ),
          }}
          component={_userToken == null ? UserMobileRegister : JournalDashboard}
        />

        <Tab.Screen
          name={'ProileSetting'}
          options={{
            headerShown: false,
            tabBarLabel: 'Profile',
            tabBarIcon: ({ color, size }) => (
              <CustomIcon
                color={color}
                icon={icons.icViewProfile}
                title={'Profile'}
              />
            ),
          }}
          component={_userToken == null ? UserMobileRegister : ProileSetting}
        />
        {/* <Tab.Screen
        name={'AboutMe'}
        options={{
          headerShown: false,
          tabBarLabel: 'EditProfile',
          tabBarIcon: ({ color, size }) => (
            <CustomIcon
              color={color}
              icon={icons.icViewProfile}
              title={'EditProfile'}
            />
          ),
        }}
        // component={_userToken == null ? EditProfile : EditProfile}
        component={UserRegistration}
      /> */}
      </Tab.Navigator>
    );
};

export default BottomNavigation;

// Custom tab bar icon & Label Component
const CustomIcon = props => {
  const { color, icon, title } = props;

  return (
    <View>
      <Image
        source={icon}
        resizeMode="contain"
        style={{
          width: BottomBar_Icon_height_width,
          height: BottomBar_Icon_height_width,
          alignSelf: 'center',
          tintColor: color,
          marginTop: 0,
        }}
      />

      <Text style={[styles.lableTextStyle, { color: color }]}>{title}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  // Bottom Label text Style
  lableTextStyle: {
    textAlign: 'center',
    fontFamily: fontName.Nunito_Bold,
    color: colorName.whiteColor,
    fontSize: fontSize.font_1_4,
    paddingTop: '3%',
  },
});
