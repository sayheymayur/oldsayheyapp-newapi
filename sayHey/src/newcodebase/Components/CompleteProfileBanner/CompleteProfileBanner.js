import {
  Dimensions,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import Colors from '../../Styles/Colors';
import GlobalStyle from '../../Styles/GlobalStyle';
import { useNavigation } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import { BaseUrl } from '../../Api/Url';
import { useEffect, useState } from 'react';
import moment from 'moment';
import InfoBanner from '../InfoBanner/InfoBanner';
const { width, height } = Dimensions.get('window');

export default CompleteProfileBanner = props => {
  const navigation = useNavigation();
  const [validAge, setValidAge] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getUserProfile();
  }, []);

  const getUserProfile = async () => {
    let userToken = await AsyncStorage.getItem('accessToken');

    await axios
      .get(`${BaseUrl}sayhey/getUserProfile`, {
        headers: {
          'content-type': 'application/json',
          Authorization: `Bearer ${userToken}`,
        },
      })
      .then(res => {
        console.log(
          'dob response at CompleteProfileBanner',
          res.data.data.userData.dob,
        );
        isValidDDMMYYYY(res.data.data.userData.dob);
      })
      .catch(err => {
        console.log('getUserProfile error at CompleteProfileBanner', err);
      });
  };

  const isValidDDMMYYYY = dateString => {
    let formatValid = moment(dateString, 'DD-MM-YYYY', true).isValid();
    if (formatValid) {
      formateDate(moment.utc(dateString, 'DD-MM-YYYY').toDate());
    } else {
      setValidAge(false);
      setLoading(false);
    }
  };

  const formateDate = datestring => {
    let dateObject = datestring;
    const today = new Date();
    const birthDate = dateObject;
    let age_now = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();

    // Adjust age if the current month/day is before the birth month/day
    if (
      monthDiff < 0 ||
      (monthDiff === 0 && today.getDate() < birthDate.getDate())
    ) {
      age_now--;
    }

    console.log('Calculated Age:', age_now);

    if (age_now > 12) {
      setValidAge(true);
      setLoading(false);
      props.updateAgeAbove12(true);
    } else {
      setValidAge(false);
      setLoading(false);
    }
  };
  if (!loading && !validAge)
    return (
      <TouchableOpacity
        onPress={() => navigation.navigate('ProfileScreen')}
        style={[styles.container, GlobalStyle.paddingHorizontal]}>
        <Image
          resizeMode="contain"
          source={require('../../assets/ProfileIcon.png')}
          style={styles.profileIcon}
        />

        <Text style={styles.infoText}>
          Complete your profile to get more relevant listener matches. Tap here
          to add your age!
        </Text>
      </TouchableOpacity>
    );
  else return <InfoBanner />;
};

const styles = StyleSheet.create({
  container: {
    height: 100,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.primaryGreen400,
  },
  profileIcon: { width: 24, height: 24, marginRight: 15 },

  infoText: {
    flex: 1,
    color: '#1A4733',
    fontSize: 14,
    fontWeight: '500',
    lineHeight: 21,
  },
});
