import React, { useState, useEffect } from 'react';
import {
  View,
  Image,
  Text,
  Dimensions,
  Platform,
  StyleSheet,
  Pressable,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import { AsynstorageKey } from '../../services';

const Tab = createBottomTabNavigator();

const screenWidth = Dimensions.get('screen').width;
import LoginScreen from '../Screens/LoginScreen/LoginScreen';
import database from '@react-native-firebase/database';
import Colors from '../Styles/Colors';
import listenersIcon from '../assets/ListenersIcon.png';
import listenerTabIconIos from '../assets/listenerTabIconIos.png';
import communityTabIconIos from '../assets/communityTabIconIos.png';
import profileTabIconIos from '../assets/profileTabIconIos.png';
import communityIcon from '../assets/CommunityIcon.png';
import profileIcon from '../assets/ProfileIcon.png';
import ListenersScreen from '../Screens/ListenersScreen/ListenersScreen';
import LoaderFullScreen from '../Components/LoaderFullScreen/LoaderFullScreen';
import ProfileScreen from '../Screens/ProfileScreen/ProfileScreen';
import CommunityScreen from '../Screens/CommunityScreen/CommunityScreen';
import { initWebSocket } from '../Utils/ws';
import ChatScreen from '../Screens/ChatScreen/ChatScreen';
import ListenerChatListScreen from '../Screens/ListenerChatListScreen/ListenerChatListScreen';

var BottomBar_Icon_height_width = 20;

const BottomNavigationTabs = props => {
  const [_userToken, _setUserToken] = useState('');
  const [remoteConfig, setRemoteConfig] = useState(null);

  useEffect(() => {
    const remoteConfigRef = database().ref('/remote-config');
    remoteConfigRef.on('value', snapshot => {
      const data = snapshot.val();
      setRemoteConfig(data);
    });
    GetLocalData(props.route.params?.walletNavigation);
  }, []);

  const GetLocalData = async () => {
    try {
      const _userToken = await AsyncStorage.getItem('accessToken');
          initWebSocket(_userToken)

      _setUserToken(await AsyncStorage.getItem(AsynstorageKey.userToken));
    } catch (e) {
      console.log('GetLocalData Error', e);
    }
  };

  if (!remoteConfig) return <LoaderFullScreen />;
  else
    return (
      <Tab.Navigator
        screenOptions={{
          tabBarActiveTintColor: Colors.primaryBlue950,
          tabBarInactiveTintColor: Colors.primaryBlue950,
          tabBarInactiveBackgroundColor: 'white',
          tabBarShowLabel: false,
          tabBarStyle: {
            height: Platform.OS == 'ios' ? 120 : 80,
          },
        }}>

        <Tab.Screen
          name={'ListenerScreen'}
          options={{
            headerShown: false,
            tabBarLabel: 'Call',
            tabBarIcon: ({ color, size, focused }) => (
              <CustomIcon
                color={color}
                icon={Platform.OS == 'ios' ? listenerTabIconIos : listenersIcon}
                title={'Call'}
                focused={focused}
              />
            ),
          }}
          component={_userToken == null ? LoginScreen : ListenersScreen}
        />
        <Tab.Screen
          name={'ChatListScreen'}
          options={{
            headerShown: false,
            tabBarLabel: 'Chat',

            tabBarIcon: ({ color, size, focused }) => (
              <CustomIcon
                color={color}
                icon={Platform.OS == 'ios' ? listenerTabIconIos : listenersIcon}
                title={'Chat'}
                focused={focused}
              />
            ),
          }}
          component={_userToken == null ? LoginScreen : ListenerChatListScreen}
        />
        <Tab.Screen
          name={'SayHey'}
          options={{
            headerShown: false,
            tabBarLabel: 'Community',
            tabBarIcon: ({ color, size, focused }) => (
              <CustomIcon
                color={color}
                icon={
                  Platform.OS == 'ios' ? communityTabIconIos : communityIcon
                }
                title={'Community'}
                focused={focused}
              />
            ),
          }}
          component={CommunityScreen}
        />

        <Tab.Screen
          name={'ProileSetting'}
          options={{
            headerShown: false,
            tabBarLabel: 'Profile',
            tabBarIcon: ({ color, size, focused }) => (
              <CustomIcon
                color={color}
                icon={Platform.OS == 'ios' ? profileTabIconIos : profileIcon}
                title={'Profile'}
                focused={focused}
              />
            ),
          }}
          component={_userToken == null ? LoginScreen : ProfileScreen}
        />
      </Tab.Navigator>
    );
};

export default BottomNavigationTabs;

// Custom tab bar icon & Label Component
const CustomIcon = props => {
  const { color, icon, title, focused } = props;

  if (Platform.OS == 'ios')
    return (
      <View>
        <View
          style={{
            padding: 8,
            paddingLeft: 20,
            paddingRight: 20,

            borderTopRightRadius: 20,
            borderTopLeftRadius: 20,
            borderBottomRightRadius: 20,
            borderBottomLeftRadius: 20,
          }}>
          <Image
            source={icon}
            resizeMode="contain"
            style={{
              width: 80,
              height: 20,
              alignSelf: 'center',
              tintColor: focused ? Colors.primaryBlue950 : '#999999',
              marginTop: 0,
            }}
          />
        </View>

        <Text
          style={{
            textAlign: 'center',
            fontWeight: '500',
            fontSize: 12,
            color: focused ? Colors.primaryBlue950 : '#999999',

            paddingTop: '3%',
          }}>
          {title}
        </Text>
      </View>
    );
  else
    return (
      <View>
        <View
          style={{
            padding: 8,
            paddingLeft: 20,
            paddingRight: 20,
            backgroundColor: focused ? Colors.primaryBlue400 : 'white',
            borderTopRightRadius: 20,
            borderTopLeftRadius: 20,
            borderBottomRightRadius: 20,
            borderBottomLeftRadius: 20,
          }}>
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
        </View>

        <Text style={[styles.lableTextStyle, { color: color }]}>{title}</Text>
      </View>
    );
};

const styles = StyleSheet.create({
  // Bottom Label text Style
  lableTextStyle: {
    textAlign: 'center',
    color: 'white',
    fontSize: 12,
    paddingTop: '3%',
  },
});
