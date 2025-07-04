import axios from 'axios';
import {
  Dimensions,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { BaseUrl } from '../../Api/Url';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation } from '@react-navigation/native';
import Colors from '../../Styles/Colors';
import { useState } from 'react';
import AboutYou from '../../Components/AboutYou/AboutYou';
import SessionHistoryList from '../../Components/SessionHistoryList/SessionHistoryList';
const { width, height } = Dimensions.get('window');

export default ProfileScreen = () => {
  const navigation = useNavigation();
  const [activeTab, setActiveTab] = useState('aboutYou');

  const logoutUser = async remoteconfig => {
    let userToken = await AsyncStorage.getItem('accessToken');
    AsyncStorage.clear();
    AsyncStorage.removeItem('accessToken');
    await AsyncStorage.setItem('remoteconfig', JSON.stringify(remoteconfig));
    navigation.navigate('UserMobileRegister');
    const BaseUrl = "https://paapi.sayhey.co.in/api/"
    axios
      .get(`${BaseUrl}auth/logoutUser`, {
        headers: {
          'content-type': 'application/json',
          Authorization: `Bearer ${userToken}`,
        },
      })
      .then(res => {
        if (res.data.success === true) {
          console.log('user logout success');
        }
      })
      .catch(err => {
        console.log('Error in logout');
      });
  };

  return (
    <View style={styles.container}>
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'center',
          alignItems: 'center',
        }}>
        <TouchableOpacity
          onPress={() => setActiveTab('aboutYou')}
          style={
            activeTab == 'aboutYou' ? styles.activeTab : styles.inActiveTab
          }>
          <Text
            style={{
              fontWeight: '700',
              color:
                activeTab == 'aboutYou' ? Colors.primaryBlue950 : Colors.black,
            }}>
            About You
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => setActiveTab('history')}
          style={
            activeTab == 'history' ? styles.activeTab : styles.inActiveTab
          }>
          <Text
            style={{
              fontWeight: '700',
              color:
                activeTab == 'history' ? Colors.primaryBlue950 : Colors.black,
            }}>
            History
          </Text>
        </TouchableOpacity>
      </View>
      {activeTab == 'aboutYou' ? (
        <AboutYou logout={data => logoutUser(data)} />
      ) : activeTab == 'history' ? (
        <SessionHistoryList />
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: width * 0.08,
    minHeight: 1200,
    backgroundColor: 'white',
    paddingTop: Platform.OS == 'ios' ? width * 0.08 * 2 : width * 0.08,
  },
  activeTab: {
    backgroundColor: Colors.primaryBlue400,
    paddingTop: 8,
    paddingBottom: 8,
    paddingLeft: 16,
    paddingRight: 16,
    borderRadius: 8,
    marginRight: 20,
  },
  inActiveTab: {
    paddingTop: 8,
    paddingBottom: 8,
    paddingLeft: 16,
    paddingRight: 16,
    borderRadius: 8,
    marginRight: 20,
  },
});
