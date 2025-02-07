import axios from 'axios';
import { Pressable, Text, View } from 'react-native';
import { BaseUrl } from '../../Api/Url';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation } from '@react-navigation/native';

export default ProfileScreen = () => {
  const navigation = useNavigation();

  const logoutUser = async () => {
    let userToken = await AsyncStorage.getItem('accessToken');
    axios
      .get(`${BaseUrl}sayhey/logoutUser`, {
        headers: {
          'content-type': 'application/json',
          Authorization: `Bearer ${userToken}`,
        },
      })
      .then(res => {
        if (res.data.success === true) {
          AsyncStorage.clear();
          AsyncStorage.removeItem('accessToken');
          navigation.navigate('UserMobileRegister');
        }
      })
      .catch(err => {
        alert('Error in logout');
      });
  };

  return (
    <View>
      <Text>Profile page</Text>
      <Pressable onPress={() => logoutUser()}>
        <Text>Logout</Text>
      </Pressable>
    </View>
  );
};
