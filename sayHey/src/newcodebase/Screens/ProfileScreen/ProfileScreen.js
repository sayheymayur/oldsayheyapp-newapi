import axios from 'axios';
import { Platform, Pressable, Text, View } from 'react-native';
import { BaseUrl } from '../../Api/Url';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation } from '@react-navigation/native';

export default ProfileScreen = () => {
  const navigation = useNavigation();

  const logoutUser = async () => {
    let userToken = await AsyncStorage.getItem('accessToken');
    AsyncStorage.clear();
    AsyncStorage.removeItem('accessToken');
    navigation.navigate('UserMobileRegister');
    axios
      .get(`${BaseUrl}sayhey/logoutUser`, {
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
    <View
      style={{
        paddingTop: Platform.OS == 'ios' ? 60 : 20,
      }}>
      <Text>Profile page</Text>
      <Pressable onPress={() => logoutUser()}>
        <Text>Logout</Text>
      </Pressable>
    </View>
  );
};
