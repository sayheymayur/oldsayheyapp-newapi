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
} from '../../theme';
import { AsynstorageKey } from '../../services';

const Tab = createBottomTabNavigator();

const screenWidth = Dimensions.get('screen').width;

import Dashboard from '../../Screen/Home/dashboard';
import ListenerScreen from '../../agora/ListenerScreen';
import JournalDashboard from '../../Screen/Journal/journal_dashboard';
import ProileSetting from '../../Screen/Profile/profile_setting';
import UserMobileRegister from '../../Screen/UserRegister/user_mobile';
import ListenerScreenChat from '../../Screen/ListenerScreenChat';
import database from '@react-native-firebase/database';
import Loader from '../../component/common/Loader';
import Colors from '../Styles/Colors';
import listenersTabIcon from './listenersTabIcon.png';
import communityTabIcon from './communityTabIcon.png';
import profileTabIcon from './profileTabIcon.png';

var BottomBar_Icon_height_width = 20;

const BottomNavigationTabs = props => {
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
          tabBarActiveTintColor: Colors.primaryBlue950,
          tabBarInactiveTintColor: Colors.primaryBlue950,
          tabBarInactiveBackgroundColor: 'white',
          tabBarShowLabel: false,
          tabBarStyle: {
            height: Platform.OS == 'ios' ? '10%' : '8%',
          },
        }}>
        <Tab.Screen
          name={screenName.ListenerScreen}
          options={{
            headerShown: false,
            tabBarLabel: 'Listeners',
            tabBarIcon: ({ color, size, focused }) => (
              <CustomIcon
                color={color}
                icon={listenersTabIcon}
                title={'Listeners'}
                focused={focused}
              />
            ),
          }}
          component={_userToken == null ? UserMobileRegister : ListenersList}
        />

        <Tab.Screen
          name={'SayHey'}
          options={{
            headerShown: false,
            tabBarLabel: 'Community',
            tabBarIcon: ({ color, size, focused }) => (
              <CustomIcon
                color={color}
                icon={communityTabIcon}
                title={'Community'}
                focused={focused}
              />
            ),
          }}
          component={Dashboard}
        />

        <Tab.Screen
          name={'ProileSetting'}
          options={{
            headerShown: false,
            tabBarLabel: 'Profile',
            tabBarIcon: ({ color, size, focused }) => (
              <CustomIcon
                color={color}
                icon={profileTabIcon}
                title={'Profile'}
                focused={focused}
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

export default BottomNavigationTabs;

// Custom tab bar icon & Label Component
const CustomIcon = props => {
  const { color, icon, title, focused } = props;

  return (
    <View>
      <View
        style={{
          padding: 10,
          paddingLeft: 20,
          paddingRight: 20,
          backgroundColor: focused ? Colors.primaryBlue400 : 'white',
          borderTopRightRadius: 15,
          borderTopLeftRadius: 15,
          borderBottomRightRadius: 15,
          borderBottomLeftRadius: 15,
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

const ListenersList = () => {
  return (
    <View style={{ backgroundColor: 'white', height: 1200 }}>
      <Text>Listener list screen</Text>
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
