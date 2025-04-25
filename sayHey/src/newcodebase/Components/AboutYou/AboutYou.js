import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Colors from '../../Styles/Colors';
import EditProfilePopup from '../EditProfilePopup/EditProfilePopup';
import { useState } from 'react';
import WebviewPopup from '../WebviewPopup/WebviewPopup';
import ProfileImageSelectionPopup from '../ProfileImageSelectionPopup/ProfileImageSelectionPopup';

export default AboutYou = props => {
  const [showEditProfilePopup, setShowEditProfilePopup] = useState(false);
  const [showPrivacy, setShowPrivacy] = useState(false);
  const [showHelp, setShowHelp] = useState(false);
  const [showProfileImagePopup, setShowProfileImagePopup] = useState(false);
  return (
    <View style={styles.container}>
      {showEditProfilePopup && (
        <EditProfilePopup closePopup={() => setShowEditProfilePopup(false)} />
      )}
      {showPrivacy && (
        <WebviewPopup
          closePopup={() => setShowPrivacy(false)}
          url={'https://sayhey.co.in/privacy/'}
        />
      )}

      {showHelp && (
        <WebviewPopup
          closePopup={() => setShowHelp(false)}
          url={'https://sayhey.co.in/contact-us/'}
        />
      )}

      {showProfileImagePopup && (
        <ProfileImageSelectionPopup
          closePopup={() => setShowProfileImagePopup(false)}
        />
      )}

      <TouchableOpacity
        onPress={() => setShowProfileImagePopup(true)}
        style={styles.profileImageWrapper}>
        <View style={styles.profileImagePlaceholder}></View>
      </TouchableOpacity>
      <Text
        style={{
          fontSize: 20,
          fontWeight: '600',
          color: '#303030',
          marginBottom: 10,
        }}>
        Anonymous
      </Text>
      <Text
        style={{
          fontSize: 14,
          fontWeight: '400',
          color: '#686868',
          marginBottom: 50,
        }}>
        25 years old, Mumbai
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
        onPress={() => props.logout()}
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
