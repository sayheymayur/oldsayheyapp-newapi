import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Colors from '../../Styles/Colors';
import EditProfilePopup from '../EditProfilePopup/EditProfilePopup';
import { useEffect, useState } from 'react';
import WebviewPopup from '../WebviewPopup/WebviewPopup';
import ProfileImageSelectionPopup from '../ProfileImageSelectionPopup/ProfileImageSelectionPopup';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import { BaseUrl } from '../../Api/Url';
import moment from 'moment';
import PopupAlert from '../PopupAlert/PopupAlert';

export default AboutYou = props => {
  const [message, setMessage] = useState(null);
  const [profilePhoto, setProfilePhoto] = useState(null);
  const [showEditProfilePopup, setShowEditProfilePopup] = useState(false);
  const [showPrivacy, setShowPrivacy] = useState(false);
  const [showHelp, setShowHelp] = useState(false);
  const [showProfileImagePopup, setShowProfileImagePopup] = useState(false);
  const [remoteConfig, setRemoteConfig] = useState(null);
  const [age, setAge] = useState(null);
  const [userData, setUserData] = useState(null);

  useEffect(() => {
    getUserProfile();
    getRemoteConfig();
  }, []);

  const getRemoteConfig = async () => {
    let config = await AsyncStorage.getItem('remoteconfig');
    let objConfig = JSON.parse(config);
    console.log('remoteConfig', objConfig.userContactLink);
    setRemoteConfig(objConfig);
  };

  const getUserProfile = async () => {
    let userToken = await AsyncStorage.getItem('accessToken');
    const BaseUrl = "https://paapi.sayhey.co.in/api/"
    await axios
      .get(`${BaseUrl}user/getuserprofile`, {
        headers: {
          'content-type': 'application/json',
          Authorization: `Bearer ${userToken}`,
        },
      })
      .then(res => {
        console.log(
          'response at AboutYou',
          res.data.data.userData.profilePhoto,
        );
        setProfilePhoto(res.data.data.profilePhoto);
        setUserData(res.data.data);
        isValidDDMMYYYY(res.data.data.dob);
      })
      .catch(err => {
        console.log('getUserProfile error at AboutYou', err);
      });
  };

  const isValidDDMMYYYY = dateString => {
    let formatValid = moment(dateString, 'DD-MM-YYYY', true).isValid();
    if (formatValid) {
      formateDate(moment.utc(dateString, 'DD-MM-YYYY').toDate());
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

    setAge(age_now);
  };

  const closeProfileImagePopup = async () => {
    setShowProfileImagePopup(false);
    getUserProfile();
  };

  const updateEditProfileMessage = async msg => {
    setShowEditProfilePopup(false);
    setMessage(msg);
  };
  const updateProfileImageMessage = async msg => {
    setShowProfileImagePopup(false);
    setMessage(msg);
  };

  const closeMessageAlert = async () => {
    setMessage(null);
    getUserProfile();
  };

  return (
    <View style={styles.container}>
      {message && (
        <PopupAlert message={message} closePopup={() => closeMessageAlert()} />
      )}
      {showEditProfilePopup && (
        <EditProfilePopup
          updateMessage={msg => updateEditProfileMessage(msg)}
          closePopup={() => setShowEditProfilePopup(false)}
        />
      )}
      {showPrivacy && (
        <WebviewPopup
          closePopup={() => setShowPrivacy(false)}
          url={remoteConfig.userPrivacyLink}
        />
      )}

      {showHelp && (
        <WebviewPopup
          closePopup={() => setShowHelp(false)}
          url={remoteConfig.userContactLink}
        />
      )}

      {showProfileImagePopup && (
        <ProfileImageSelectionPopup
          updateMessage={msg => updateProfileImageMessage(msg)}
          closePopup={() => closeProfileImagePopup()}
        />
      )}

      <TouchableOpacity
        onPress={() => setShowProfileImagePopup(true)}
        style={styles.profileImageWrapper}>
        {profilePhoto ? (
          <Image
            style={styles.profileImagePlaceholder}
            resizeMode={'contain'}
            source={{ uri: profilePhoto }}
          />
        ) : (
          <View style={styles.profileImagePlaceholder}></View>
        )}
        <View
          style={{
            position: 'absolute',
            bottom: 10,
            right: 10,
            padding: 5,
            borderRadius: 15,
            backgroundColor: 'white',
            elevation: 1,
          }}>
          <Image
            style={{
              width: 15,
              height: 15,
            }}
            resizeMode={'contain'}
            source={require('../../assets/editIcon.png')}
          />
        </View>
      </TouchableOpacity>
      <Text
        style={{
          fontSize: 20,
          fontWeight: '600',
          color: '#303030',
          marginBottom: 10,
        }}>
        {userData?.username}
      </Text>
      <Text
        style={{
          fontSize: 14,
          fontWeight: '400',
          color: '#686868',
          marginBottom: 50,
        }}>
        {`${age ? age + ' years old, ' : ''}`}
        {`${userData?.stateName ? userData.stateName : ''}`}
      </Text>

      <TouchableOpacity
        onPress={() => setShowEditProfilePopup(true)}
        style={styles.menuItemWrapper}>
        <Text style={styles.menuItemTitleText}>Edit Profile</Text>
        <Text style={styles.menuItemDescriptionText}>
          Change your display name, phone number, etc
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        onPress={() => setShowHelp(true)}
        style={styles.menuItemWrapper}>
        <Text style={styles.menuItemTitleText}>Help Center</Text>
        <Text style={styles.menuItemDescriptionText}>
          FAQs and answers to all your queries
        </Text>
      </TouchableOpacity>
      <TouchableOpacity
        onPress={() => setShowPrivacy(true)}
        style={styles.menuItemWrapper}>
        <Text style={styles.menuItemTitleText}>Privacy Policy</Text>
        <Text style={styles.menuItemDescriptionText}>
          Learn how SayHey uses your data
        </Text>
      </TouchableOpacity>
      <TouchableOpacity
        onPress={() => props.logout(remoteConfig)}
        style={styles.menuItemWrapper}>
        <Text style={styles.menuItemTitleText}>Log Out</Text>
        <Text style={styles.menuItemDescriptionText}>
          Sign out of the SayHey app
        </Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  menuItemWrapper: {
    width: '100%',
    flexDirection: 'column',
    justifyContent: 'flex-start',
    marginBottom: 30,
  },
  menuItemTitleText: {
    fontSize: 16,
    fontWeight: '500',
    color: '#303030',
    marginBottom: 0,
  },
  menuItemDescriptionText: {
    fontSize: 14,
    fontWeight: '400',
    color: '#686868',
  },
  container: {
    width: '100%',
    flexDirection: 'column',
    alignItems: 'center',
    marginTop: 50,
  },
  profileImageWrapper: {
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  profileImagePlaceholder: {
    backgroundColor: Colors.primaryBlue200,
    minWidth: 120,
    minHeight: 120,
    borderRadius: 120,
  },
});
