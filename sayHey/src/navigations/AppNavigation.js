import 'react-native-gesture-handler';

import React, { useState, useEffect } from 'react';
import {
  createStackNavigator,
  TransitionSpecs,
  TransitionPresets,
} from '@react-navigation/stack';
import dynamicLinks from '@react-native-firebase/dynamic-links';

import messaging from '@react-native-firebase/messaging';

import {
  NavigationContainer,
  DrawerActions,
  useNavigation,
  DefaultTheme,
  DarkTheme,
} from '@react-navigation/native';
// import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
// import { createDrawerNavigator } from '@react-navigation/drawer';
import {
  View,
  Image,
  Platform,
  TouchableOpacity,
  useColorScheme,
  Text,
} from 'react-native';

import ZegoUIKitPrebuiltCallService, {
  ZegoCallInvitationDialog,
  ZegoUIKitPrebuiltCallWaitingScreen,
  ZegoUIKitPrebuiltCallInCallScreen,
  ZegoUIKitPrebuiltCallFloatingMinimizedView,
} from '@zegocloud/zego-uikit-prebuilt-call-rn';

import { screenName } from '../theme';

import analytics from '@react-native-firebase/analytics';

import SplashScreen from '../Screen/SplashScreen/splash_screen';
import UserMobileRegister from '../Screen/UserRegister/user_mobile';
import VerifyUser from '../Screen/UserRegister/verify_user';
import UserRegistration from '../Screen/UserRegister/user_registration';
import AboutMe from '../Screen/UserRegister/about_me';
import UserLogin from '../Screen/UserLogin/user_login';
import ForgotPassword from '../Screen/UserLogin/forgot_password';
import ResetPassword from '../Screen/UserLogin/reset_password';
import CategoryList from '../Screen/Category/category_list';
import CommingSoon from '../Screen/CommingSoon/soon';
import Dashboard from '../Screen/Home/dashboard';
// import DrawerContainer from '../DrawerContainer/DrawerContainer';
import SharePost from '../Screen/PostShare/share_post';
import UserProfile from '../Screen/Profile/profile';
import EditProfile from '../Screen/Profile/edit_profile';
import OtherUserProfile from '../Screen/Profile/other_user_profile';
import UserSavedPost from '../Screen/SavedPost/user_saved_post';
import UserPrivacySetting from '../Screen/PrivacySetting/user_privacy_setting';
import InfluencersList from '../Screen/Category/influencers_list';
import FollowerFollowingList from '../Screen/Profile/follower_following_list';
import PolicyPages from '../Screen/PolicyPages/policy_pages';
import HelpSupport from '../Screen/HelpSupport/help_support';
import Discussion from '../Screen/Fourms/discussions';
import DiscussionDetail from '../Screen/Fourms/discussions_detail';
import Notification from '../Screen/Notifications/notifaction';
import RateUs from '../Screen/RateUs/rate_us';
import ChangePassword from '../Screen/UserLogin/change_password';
import SharePostAsMood from '../Screen/PostShare/share_post_as_mood';
import Comments from '../Screen/Comment/comments';
import SearchPost from '../Screen/SavedPost/search_post';
import MainSplashScreen from '../Screen/SplashScreen/main_splash_screen';
import Chat from '../Screen/UserChat/chat';
import ProileSetting from '../Screen/Profile/profile_setting';
import WelcomeTo from '../Screen/UserRegister/welcome_to';
import CommunityList from '../Screen/Community/community_list';
import ChatUserList from '../Screen/UserChat/chat_user_list';
import JournalDashboard from '../Screen/Journal/journal_dashboard';
import JargonList from '../Screen/Jargon/jargon_list';
import JargonDetail from '../Screen/Jargon/jargon_detail';
import GlobleWebView from '../Screen/WebViews/GlobleWebView';
import UserMoodList from '../Screen/Journal/user_mod_list';
import SaveUserMood from '../Screen/Journal/save_user_mood';
import PostFullView from '../Screen/Community/post_full_view';
import CommunityCatoegoryList from '../Screen/Community/commnity_category_list';
import WelcomeMessage from '../Screen/SplashScreen/welcome_message';
import BlockUserList from '../Screen/Profile/block_user_list';

import MoodTrackerScreen from '../Screen/MoodTrackerScreen';
import FeedbackScreen from '../Screen/FeedbackScreen';
import WalletScreen from '../Screen/WalletScreen';
import ListenerScreen from '../Screen/ListenerScreen';
import PaymentScreen from '../Screen/PaymentScreen';
import ListenerSessionsScreen from '../Screen/ListenerSessions/ListenerSessionsScreen';
import HelpAndSupportScreen from '../Screen/HelpAndSupport/HelpAndSupportScreen';
import AddHelpAndSupportScreen from '../Screen/HelpAndSupport/AddHelpAndSupportScreen';
import ListenerBookScreen from '../Screen/ListenerBookScreen';
import ListenerRatingReviewScreen from '../Screen/ListenerRatingReviewScreen';
import BottomNavigation from '../BottomNavigation';
import ListenerChatScreen from '../Screen/ListenerChatScreen';

// const Tab = createBottomTabNavigator();
const MyTheme = {
  dark: false,
  colors: {
    primary: 'rgb(255, 45, 85)',
    background: 'rgb(242, 242, 242)',
    card: 'rgb(255, 255, 255)',
    text: 'rgb(28, 28, 30)',
    border: 'rgb(199, 199, 204)',
    notification: 'rgb(255, 69, 58)',
  },
};

const Stack = createStackNavigator();
const config = {
  animation: 'spring',
  config: {
    stiffness: 1000,
    damping: 500,
    mass: 3,
    overshootClamping: true,
    restDisplacementThreshold: 0.01,
    restSpeedThreshold: 0.01,
  },
};

const horizontalAnimation = {
  gestureDirection: 'horizontal',
  cardStyleInterpolator: ({ current, layouts }) => {
    return {
      cardStyle: {
        transform: [
          {
            translateX: current.progress.interpolate({
              inputRange: [0, 1],
              outputRange: [layouts.screen.width, 0],
            }),
          },
        ],
      },
    };
  },
};

const NotificationListeners = () => {
  const { navigate } = useNavigation();
  const unsubscribe = messaging().onMessage(async remoteMessage => {
    console.log('A new FCM message arrived!', remoteMessage);
    onDisplayNotification(remoteMessage);
    console.log('MY NOTIFICATION : ' + JSON.stringify(remoteMessage));

    setTimeout(() => {
      console.log('REDIRECTING...');
      navigate(screenName.ListenerChatScreen);
    }, 3100);
  });

  // Check whether an initial notification is available
  messaging()
    .getInitialNotification()
    .then(remoteMessage => {
      if (remoteMessage) {
        // console.log('getInitialNotification-------', remoteMessage);
        console.log('MY INIT NOTIFICATION : ' + JSON.stringify(remoteMessage));
        setTimeout(() => {
          let screenName =
            remoteMessage.notification.screen ||
            remoteMessage.notification.redirect;
          if (screenName) navigate(screenName);
        }, 3100);
        if (
          !!remoteMessage?.data &&
          remoteMessage?.data?.redirect_to == 'Notification'
        ) {
          setTimeout(() => {
            navigate('Notification');
          }, 3100);
        }
      }
    });

  messaging().onNotificationOpenedApp(remoteMessage => {
    // console.log('onDisplayNotification-------', remoteMessage);

    console.log(remoteMessage);
    if (
      !!remoteMessage?.data &&
      remoteMessage?.data?.redirect_to == 'Notification'
    ) {
      setTimeout(() => {
        navigate('Notification');
      }, 1000);
    }
  });

  return unsubscribe;
};

function MainNavigator() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="MainSplashScreen"
        component={MainSplashScreen}
        options={{ headerShown: false }}
      />

      <Stack.Screen
        name="SplashScreen"
        component={SplashScreen}
        options={{
          orientation: 'portrait',
          headerShown: false,
          transitionSpec: {
            open: TransitionSpecs.TransitionIOSSpec,
            close: TransitionSpecs.TransitionIOSSpec,
          },
        }}
      />

      <Stack.Screen
        name="UserMobileRegister"
        component={UserMobileRegister}
        options={{
          orientation: 'portrait',
          headerShown: false,
          transitionSpec: {
            open: TransitionSpecs.TransitionIOSSpec,
            close: TransitionSpecs.TransitionIOSSpec,
          },
        }}
      />

      <Stack.Screen
        name="VerifyUser"
        component={VerifyUser}
        options={{
          orientation: 'portrait',
          headerShown: false,
          transitionSpec: {
            open: TransitionSpecs.TransitionIOSSpec,
            close: TransitionSpecs.TransitionIOSSpec,
          },
        }}
      />

      <Stack.Screen
        name="UserRegistration"
        component={UserRegistration}
        options={{
          orientation: 'portrait',
          headerShown: false,
          transitionSpec: {
            open: TransitionSpecs.TransitionIOSSpec,
            close: TransitionSpecs.TransitionIOSSpec,
          },
        }}
      />

      <Stack.Screen
        name="AboutMe"
        component={AboutMe}
        options={{ orientation: 'portrait', headerShown: false }}
      />
      <Stack.Screen
        name="UserLogin"
        component={UserLogin}
        options={{ orientation: 'portrait', headerShown: false }}
      />
      <Stack.Screen
        name="ForgotPassword"
        component={ForgotPassword}
        options={{ orientation: 'portrait', headerShown: false }}
      />
      <Stack.Screen
        name="ResetPassword"
        component={ResetPassword}
        options={{ orientation: 'portrait', headerShown: false }}
      />
      <Stack.Screen
        name="CategoryList"
        component={CategoryList}
        options={{ orientation: 'portrait', headerShown: false }}
      />
      <Stack.Screen
        name="SayHey"
        component={Dashboard}
        options={{
          orientation: 'portrait',
          headerShown: false,
          transitionSpec: {
            open: TransitionSpecs.TransitionIOSSpec,
            close: TransitionSpecs.TransitionIOSSpec,
          },
        }}
      />
      <Stack.Screen
        name="CommingSoon"
        component={CommingSoon}
        options={{ orientation: 'portrait', headerShown: false }}
      />
      {/* <Stack.Screen name='Dashboard' component={Dashboard} options={{ orientation: 'portrait', headerShown: false }} /> */}
      <Stack.Screen
        name="SharePost"
        component={SharePost}
        options={{
          orientation: 'portrait',
          headerShown: false,
          transitionSpec: {
            open: TransitionSpecs.TransitionIOSSpec,
            close: TransitionSpecs.TransitionIOSSpec,
          },
        }}
      />
      <Stack.Screen
        name="UserProfile"
        component={UserProfile}
        options={{
          orientation: 'portrait',
          headerShown: false,
          transitionSpec: {
            open: TransitionSpecs.TransitionIOSSpec,
            close: TransitionSpecs.TransitionIOSSpec,
          },
        }}
      />
      <Stack.Screen
        name="EditProfile"
        component={EditProfile}
        options={{
          orientation: 'portrait',
          headerShown: false,
          transitionSpec: {
            open: TransitionSpecs.TransitionIOSSpec,
            close: TransitionSpecs.TransitionIOSSpec,
          },
        }}
      />
      <Stack.Screen
        name="OtherUserProfile"
        component={OtherUserProfile}
        options={{ orientation: 'portrait', headerShown: false }}
      />
      <Stack.Screen
        name="UserSavedPost"
        component={UserSavedPost}
        options={{ orientation: 'portrait', headerShown: false }}
      />
      <Stack.Screen
        name="UserPrivacySetting"
        component={UserPrivacySetting}
        options={{ orientation: 'portrait', headerShown: false }}
      />
      <Stack.Screen
        name="InfluencersList"
        component={InfluencersList}
        options={{ orientation: 'portrait', headerShown: false }}
      />
      <Stack.Screen
        name="FollowerFollowingList"
        component={FollowerFollowingList}
        options={{ orientation: 'portrait', headerShown: false }}
      />
      <Stack.Screen
        name="PolicyPages"
        component={PolicyPages}
        options={{ orientation: 'portrait', headerShown: false }}
      />
      <Stack.Screen
        name="HelpSupport"
        component={HelpSupport}
        options={{ orientation: 'portrait', headerShown: false }}
      />
      <Stack.Screen
        name="Discussion"
        component={Discussion}
        options={{ orientation: 'portrait', headerShown: false }}
      />
      <Stack.Screen
        name="DiscussionDetail"
        component={DiscussionDetail}
        options={{ orientation: 'portrait', headerShown: false }}
      />
      <Stack.Screen
        name="Notification"
        component={Notification}
        options={{ orientation: 'portrait', headerShown: false }}
      />
      <Stack.Screen
        name="RateUs"
        component={RateUs}
        options={{ orientation: 'portrait', headerShown: false }}
      />
      <Stack.Screen
        name="ChangePassword"
        component={ChangePassword}
        options={{ orientation: 'portrait', headerShown: false }}
      />
      <Stack.Screen
        name="SharePostAsMood"
        component={SharePostAsMood}
        options={{ orientation: 'portrait', headerShown: false }}
      />
      <Stack.Screen
        name="Comments"
        component={Comments}
        options={{ orientation: 'portrait', headerShown: false }}
      />
      <Stack.Screen
        name="SearchPost"
        component={SearchPost}
        options={{ orientation: 'portrait', headerShown: false }}
      />
      <Stack.Screen
        name="Chat"
        component={Chat}
        options={{ orientation: 'portrait', headerShown: false }}
      />
      <Stack.Screen
        name="ProileSetting"
        component={ProileSetting}
        options={{ orientation: 'portrait', headerShown: false }}
      />
      <Stack.Screen
        name="WelcomeTo"
        component={WelcomeTo}
        options={{ orientation: 'portrait', headerShown: false }}
      />
      <Stack.Screen
        name="CommunityList"
        component={CommunityList}
        options={{ orientation: 'portrait', headerShown: false }}
      />
      <Stack.Screen
        name="ChatUserList"
        component={ChatUserList}
        options={{ orientation: 'portrait', headerShown: false }}
      />
      <Stack.Screen
        name="JournalDashboard"
        component={JournalDashboard}
        options={{ orientation: 'portrait', headerShown: false }}
      />
      <Stack.Screen
        name="JargonList"
        component={JargonList}
        options={{ orientation: 'portrait', headerShown: false }}
      />
      <Stack.Screen
        name="JargonDetail"
        component={JargonDetail}
        options={{ orientation: 'portrait', headerShown: false }}
      />
      <Stack.Screen
        name="GlobleWebView"
        component={GlobleWebView}
        options={{ orientation: 'portrait', headerShown: false }}
      />
      <Stack.Screen
        name="UserMoodList"
        component={UserMoodList}
        options={{ orientation: 'portrait', headerShown: false }}
      />
      <Stack.Screen
        name="SaveUserMood"
        component={SaveUserMood}
        options={{ orientation: 'portrait', headerShown: false }}
      />
      <Stack.Screen
        name="PostFullView"
        component={PostFullView}
        options={{ orientation: 'portrait', headerShown: false }}
      />
      <Stack.Screen
        name="CommunityCatoegoryList"
        component={CommunityCatoegoryList}
        options={{ orientation: 'portrait', headerShown: false }}
      />
      <Stack.Screen
        name="WelcomeMessage"
        component={WelcomeMessage}
        options={{ orientation: 'portrait', headerShown: false }}
      />
      <Stack.Screen
        name="BlockUserList"
        component={BlockUserList}
        options={{ orientation: 'portrait', headerShown: false }}
      />
    

      <Stack.Screen
        name={screenName.MoodTrackerScreen}
        component={MoodTrackerScreen}
        options={{ headerShown: false }}
      />

      <Stack.Screen
        name={screenName.FeedbackScreen}
        component={FeedbackScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={screenName.WalletScreen}
        component={WalletScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={screenName.ListenerScreen}
        component={ListenerScreen}
        options={{ headerShown: false }}
      />

      <Stack.Screen
        name={screenName.PaymentScreen}
        component={PaymentScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={screenName.ListenerSessionsScreen}
        component={ListenerSessionsScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={screenName.HelpAndSupportScreen}
        component={HelpAndSupportScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={screenName.AddHelpAndSupportScreen}
        component={AddHelpAndSupportScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={screenName.ListenerBookScreen}
        component={ListenerBookScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={screenName.ListenerChatScreen}
        component={ListenerChatScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={screenName.ListenerRatingReviewScreen}
        component={ListenerRatingReviewScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={screenName.BottomNavigation}
        component={BottomNavigation}
        options={{ headerShown: false }}
      />

      <Stack.Screen
        options={{ headerShown: false }}
        // DO NOT change the name
        name="ZegoUIKitPrebuiltCallWaitingScreen"
        component={ZegoUIKitPrebuiltCallWaitingScreen}
      />
      <Stack.Screen
        options={{ headerShown: false }}
        // DO NOT change the name
        name="ZegoUIKitPrebuiltCallInCallScreen"
        component={ZegoUIKitPrebuiltCallInCallScreen}
      />
    </Stack.Navigator>
  );
}

// const Drawer = createDrawerNavigator();

function DrawerStack() {
  const navigation = useNavigation();
  return (
    <Drawer.Navigator
      drawerPosition="left"
      screenOptions={{ headerShown: false }}
      drawerStyle={{
        width: 250,
      }}
      drawerContent={props => <DrawerContainer {...props} />}>
      <Drawer.Screen
        name="Dashboard"
        component={Dashboard}
        options={{
          headerStyle: {
            backgroundColor: '#ffb447',
          },
          title: 'Dashboard',
          headerTintColor: '#fff',
          headerTitleStyle: {
            fontWeight: 'normal',
          },
          headerLeft: () => (
            <TouchableOpacity
              style={{ padding: 10 }}
              onPress={() => {
                navigation.dispatch(DrawerActions.openDrawer());
              }}>
              <Image
                style={{
                  justifyContent: 'center',
                  width: 20,
                  height: 20,
                  margin: 6,
                }}
                source={require('../../assets/icons/ic_drawer_menu.png')}
              />
            </TouchableOpacity>
          ),
          headerRight: () => (
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'flex-end',
                marginRight: 20,
                width: 120,
              }}>
              <TouchableOpacity
                style={{ marginRight: 15 }}
                onPress={() => {
                  // AsyncStorage.clear();
                  // AsyncStorage.removeItem('userName');
                  // AsyncStorage.removeItem('sessionId');
                  // navigation.replace('Welcome');
                }}>
                <Image
                  style={{
                    justifyContent: 'center',
                    width: 25,
                    height: 25,
                    tintColor: '#fff',
                  }}
                // source={require('../../assets/icons/ic_logout.png')}
                />
              </TouchableOpacity>
            </View>
          ),
        }}
      />
    </Drawer.Navigator>
  );
}
function DrawerStack1() {
  const navigation = useNavigation();
  return (
    <Drawer.Navigator
      drawerPosition="left"
      screenOptions={{ headerShown: false }}
      drawerStyle={{
        width: 250,
      }}
      drawerContent={props => <DrawerContainer {...props} />}>
      <Drawer.Screen
        name="Discussion"
        component={Discussion}
        options={{
          headerStyle: {
            backgroundColor: '#ffb447',
          },
          title: 'Dashboard',
          headerTintColor: '#fff',
          headerTitleStyle: {
            fontWeight: 'normal',
          },
          headerLeft: () => (
            <TouchableOpacity
              style={{ padding: 10 }}
              onPress={() => {
                navigation.dispatch(DrawerActions.openDrawer());
              }}>
              <Image
                style={{
                  justifyContent: 'center',
                  width: 20,
                  height: 20,
                  margin: 6,
                }}
                source={require('../../assets/icons/ic_drawer_menu.png')}
              />
            </TouchableOpacity>
          ),
          headerRight: () => (
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'flex-end',
                marginRight: 20,
                width: 120,
              }}>
              <TouchableOpacity
                style={{ marginRight: 15 }}
                onPress={() => {
                  // AsyncStorage.clear();
                  // AsyncStorage.removeItem('userName');
                  // AsyncStorage.removeItem('sessionId');
                  // navigation.replace('Welcome');
                }}>
                <Image
                  style={{
                    justifyContent: 'center',
                    width: 25,
                    height: 25,
                    tintColor: '#fff',
                  }}
                // source={require('../../assets/icons/ic_logout.png')}
                />
              </TouchableOpacity>
            </View>
          ),
        }}
      />
    </Drawer.Navigator>
  );
}

export default function AppContainer() {
  const scheme = useColorScheme();
  const routeNameRef = React.useRef();
  const navigationRef = React.useRef();

  const HandleDeepLinking = () => {
    const { navigate } = useNavigation();
    const handleDynamicLinks = async link => {
      let productId = link.url != null ? link.url.split('=').pop() : '';

      console.log('productId---', productId);
      setTimeout(() => {
        navigate('DiscussionDetail', {
          postId: productId,
        });
      }, 3000);
    };
    useEffect(() => {
      // const unsubscribe = dynamicLinks().onLink(handleDynamicLinks)

      const unsubscribe = dynamicLinks()
        .getInitialLink()
        .then(link => {
          link != null ? handleDynamicLinks(link) : null;
        });

      return () => unsubscribe();
    }, []);

    return null;
  };

  return (
    <NavigationContainer
      theme={scheme === 'dark' ? DefaultTheme : DefaultTheme}
      ref={navigationRef}
      onReady={() => {
        routeNameRef.current = navigationRef.current.getCurrentRoute().name;
      }}
      onStateChange={async () => {
        const previousRouteName = routeNameRef.current;
        const currentRouteName = navigationRef.current.getCurrentRoute().name;

        if (previousRouteName !== currentRouteName) {
          await analytics().logScreenView({
            screen_name: currentRouteName,
            screen_class: currentRouteName,
          });
        }
        routeNameRef.current = currentRouteName;
      }}>
      <HandleDeepLinking />
      <ZegoCallInvitationDialog />

      <MainNavigator />
      <NotificationListeners />
      <ZegoUIKitPrebuiltCallFloatingMinimizedView />
    </NavigationContainer>
  );
}
