import {
  Dimensions,
  Image,
  Keyboard,
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import Colors from '../../Styles/Colors';
import { ScrollView } from 'react-native-gesture-handler';
import GlobalStyle from '../../Styles/GlobalStyle';
import { useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import { BaseUrl } from '../../Api/Url';
import GenderPopup from '../GenderPopup/GenderPopup';
import LocationPopup from '../LocationPopup/LocationPopup';
import DateTimePicker from '@react-native-community/datetimepicker';
import DateSelectionPopup from '../DateSelectionPopup/DateSelectionPopup';
import moment from 'moment';
const windowHeight = Dimensions.get('window').height;
const screenWidth = Dimensions.get('screen').width;

const genderData = {
  title: 'Select your gender',
  options: ['Male', 'Female', 'Others', 'Prefer not to say'],
};

export default EditProfilePopup = props => {
  const [focusedInput, setFocusedInput] = useState(null);
  const [userData, setUserData] = useState(null);
  const [name, setName] = useState('');
  const [dob, setDob] = useState(null);
  const [iosDob, setIosDob] = useState(null);
  const [age, setAge] = useState(null);
  const [ageError, setAgeError] = useState(false);
  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState(false);
  const [stateId, setStateId] = useState(0);
  const [selectedGender, setSelectedGender] = useState('');
  const [stateList, setStateList] = useState([]);
  const [showGenderSelectionPopup, setShowGenderSelectionPopup] =
    useState(false);
  const [showAgePopup, setShowAgePopup] = useState(false);
  const [showLocationPopup, setShowLocationPopup] = useState(false);
  const [showDateSelectionPopup, setShowDateSelectionPopup] = useState(false);

  useEffect(() => {
    getUserProfile();
  }, []);

  useEffect(() => {
    if (
      showDateSelectionPopup ||
      showLocationPopup ||
      showGenderSelectionPopup
    ) {
      setFocusedInput(null);
      Keyboard.dismiss();
    }
  }, [showDateSelectionPopup, showLocationPopup, showGenderSelectionPopup]);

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
        console.log('getUserProfile response', res.data.data);
        setUserData(res.data.data);
        setName(res.data.data.username);
        setEmail(res.data.data.emailId);
        setStateId(res.data.data.stateId);
        isValidDDMMYYYY(res.data.data.dob);
        setSelectedGender(res.data.data.gender);
        setStateList(res.data.data.stateList);
        console.log('dob from database', res.data.data.dob);
        // handleDobChange(res.data.data.userData.dob);
      })
      .catch(err => {
        console.log('getUserProfile error', err);
      });
  };

  const isValidDDMMYYYY = dateString => {
    let formatValid = moment(dateString, 'DD-MM-YYYY', true).isValid();
    if (formatValid) {
      formateDate(moment.utc(dateString, 'DD-MM-YYYY').toDate());
    }
  };

  const handleNameChange = value => {
    setName(value);
  };

  const handleGenderChange = value => {
    setSelectedGender(value);
    setShowGenderSelectionPopup(false);
  };

  const handleLocationChange = value => {
    setStateId(value);
    setShowLocationPopup(false);
  };

  const handleDobChange = value => {
    setShowDateSelectionPopup(false);
    if (value.length == 0) {
      console.log('Invalid date');
      return;
    }
    let ageDate = new Date(value);
    setDob(ageDate); // Save the formatted date
    console.log('dob', ageDate);

    if (ageDate) {
      const formattedDate = moment(ageDate).format('DD-MM-YYYY'); // Format as DD-MM-YYYY

      console.log('Formatted DOB:', formattedDate);

      // Calculate age
      const today = new Date();
      const birthDate = new Date(ageDate);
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

      if (age_now >= 12) {
        setAge(age_now); // Save the calculated age
        setDob(formattedDate);
      } else {
        setAgeError(true);
        setAge(null);
      }
    }
  };

  const handleEmailChange = value => {
    if (value.length == 0) {
      setEmail(value);
      setEmailError(false);
      return;
    }
    // Regular expression for validating email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]*$/;

    if (!emailRegex.test(value)) {
      setEmail(value);
      setEmailError(true); // Update state only if the input matches the email format or is empty
    } else {
      setEmailError(false);
      setEmail(value);
    }
  };

  const updateProfile = async () => {
    console.log('dob and existingDob', dob, userData.dob);
    console.log('UserData', userData);
    let updateRequired = false;
    let data = {};
    if (ageError || emailError) {
      // alert('Please correct the errors before saving.');
      return;
    }
    if (name != userData.username) {
      data.username = name;
      updateRequired = true;
    }

    if (dob != userData.dob) {
      data.DOB = dob;
      updateRequired = true;
    }

    if (selectedGender != userData.gender) {
      data.gender = selectedGender;
      updateRequired = true;
    }

    if (email != userData.emailId) {
      data.email = email == '' ? null : email;
      updateRequired = true;
    }

    if (stateId != userData.stateId) {
      data.stateId = stateId;
      updateRequired = true;
    }
    data.IsDoctor = 0;

    console.log('Data to be submitted', data);

    let userToken = await AsyncStorage.getItem('accessToken');
    const BaseUrl = "https://paapi.sayhey.co.in/api/"
    if (updateRequired) {
      await axios
        .post(`${BaseUrl}user/updateprofile`, data, {
          headers: {
            'content-type': 'application/json',
            Authorization: `Bearer ${userToken}`,
          },
        })
        .then(res => {
          console.log('createPost response', res.data);
          if (res.status == 200) {
            props.updateMessage('Profile updated successfully');
            props.closePopup();
          }
          // navigation.goBack();
        })
        .catch(err => {
          props.updateMessage(
            'Error updating profile. Please try again later.',
          );
          console.log('updateProfile error', err);
        });
    }
  };

  const formateDate = datestring => {
    setAgeError(false);
    console.log('datestring', typeof datestring);
    if (Platform.OS == 'android') setShowDateSelectionPopup(false);
    if (Platform.OS == 'ios') setIosDob(datestring);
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
      setAge(age_now); // Save the calculated age
      console.log('before setDob', moment(dateObject).format('DD-MM-YYYY'));
      setDob(moment(dateObject).format('DD-MM-YYYY'));
    } else {
      setAgeError(true);
      setAge(null);
    }
  };

  return (
    <Modal
      onRequestClose={() => props.closePopup()}
      animationType="slide"
      transparent={true}
      visible={true}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.popupBackground}>
        {showGenderSelectionPopup && (
          <GenderPopup
            closePopup={() => setShowGenderSelectionPopup(false)}
            updateSelection={option => handleGenderChange(option)}
            selected={selectedGender}
            data={genderData}
          />
        )}

        {showLocationPopup && (
          <LocationPopup
            closePopup={() => setShowLocationPopup(false)}
            updateSelection={option => handleLocationChange(option)}
            selected={stateId}
            data={stateList}
          />
        )}

        {showDateSelectionPopup && Platform.OS == 'android' && (
          <DateTimePicker
            onChange={(event, value) => formateDate(value)}
            value={new Date()}
          />
        )}

        {showDateSelectionPopup && Platform.OS == 'ios' && (
          <Pressable
            onPress={() => setShowDateSelectionPopup(false)}
            style={{
              position: 'absolute',
              flex: 1,
              width: screenWidth,
              height: windowHeight,
              justifyContent: 'center',
              alignItems: 'center',
              zIndex: 1,
              backgroundColor: 'rgba(0,0,0,0.3)',
            }}>
            <View
              style={{
                backgroundColor: 'white',
                width: '100%',
                height: 'auto',
              }}>
              <DateTimePicker
                display="inline"
                onChange={(event, value) => formateDate(value)}
                value={iosDob == null ? new Date() : iosDob}
              />
              <View
                style={{
                  width: '100%',
                  marginTop: 10,
                  padding: screenWidth * 0.08,
                }}>
                <TouchableOpacity
                  onPress={() => setShowDateSelectionPopup(false)}
                  style={GlobalStyle.fullBtn}>
                  <Text style={GlobalStyle.fullBtnText}>OK</Text>
                </TouchableOpacity>
              </View>
            </View>
          </Pressable>
        )}

        <TouchableOpacity
          onPress={() => props.closePopup()}
          style={{ flex: 1 }}>
          {/* A pressable area to close the popup */}
        </TouchableOpacity>
        <View style={styles.centeredView}>
          <View style={styles.modalView}>
            <View style={styles.modelContent}>
              <TouchableOpacity
                onPress={() =>
                  focusedInput == null ? props.closePopup() : Keyboard.dismiss()
                }
                style={{
                  width: '100%',
                  flexDirection: 'row',
                  alignItems: 'flex-start',
                  justifyContent: 'flex-start',
                  padding: 25,
                  marginBottom: 10,
                }}>
                <Image
                  source={require('../../assets/closeIcon1.png')}
                  style={{
                    width: 15,
                    height: 15,
                  }}
                />
              </TouchableOpacity>
              {focusedInput != 'email' && (
                <View
                  style={
                    focusedInput == 'name'
                      ? styles.textInputContainer
                      : styles.textInputContainer
                  }>
                  <View style={styles.textInputWrapper}>
                    <TextInput
                      value={name}
                      placeholder="Name"
                      keyboardType="default"
                      placeholderTextColor="#8A8A8A"
                      onChangeText={text => handleNameChange(text)}
                      style={styles.textInput}
                      onFocus={() => setFocusedInput('name')}
                      onBlur={() => setFocusedInput(null)}
                    />
                  </View>
                  <Text style={styles.instructionsText}>
                    Optional, only if you want listeners to address you by your
                    name
                  </Text>
                </View>
              )}

              {/* <View style={styles.textInputContainer}>
                <View style={styles.textInputWrapper}>
                  <TextInput
                    placeholder="Age"
                    keyboardType="default"
                    placeholderTextColor="#8A8A8A"
                    onChangeText={text => console.log(text)}
                    style={styles.textInput}
                  />
                </View>
                <Text style={styles.instructionsText}>
                  Optional, to help match you with listeners closer to your age
                </Text>
              </View> */}

              {focusedInput == null && (
                <View style={styles.textInputContainer}>
                  <TouchableOpacity
                    onPress={() => setShowDateSelectionPopup(true)}
                    style={{
                      height: screenWidth / 8,
                      width: '100%',
                      flexDirection: 'row',
                      justifyContent: 'flex-start',
                      alignItems: 'center',
                      alignContent: 'center',
                      alignSelf: 'center',
                      borderRadius: 12,
                      borderWidth: 1,
                      backgroundColor: Colors.inputBackground,
                      borderColor: Colors.inputBackground,
                      marginBottom: 5,
                      paddingHorizontal: 15,
                    }}>
                    {age ? (
                      <Text
                        style={{
                          width: '100%',
                          fontSize: 16,
                          color: Colors.primaryBlue950,
                          fontWeight: '600',
                        }}>
                        {age}
                      </Text>
                    ) : (
                      <Text
                        style={{
                          width: '100%',
                          fontSize: 16,
                          fontWeight: '600',
                          color: '#8A8A8A',
                        }}>
                        Age
                      </Text>
                    )}
                  </TouchableOpacity>
                  {ageError ? (
                    <Text style={GlobalStyle.ErrorText}>
                      Age must be above 12
                    </Text>
                  ) : (
                    <Text style={styles.instructionsText}>
                      Optional, to help match you with listeners closer to your
                      age
                    </Text>
                  )}
                </View>
              )}

              {focusedInput == null && (
                <View style={styles.textInputContainer}>
                  <TouchableOpacity
                    onPress={() => setShowGenderSelectionPopup(true)}
                    style={{
                      height: screenWidth / 8,
                      width: '100%',
                      flexDirection: 'row',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      alignContent: 'center',
                      alignSelf: 'center',
                      borderRadius: 12,
                      borderWidth: 1,
                      backgroundColor: Colors.inputBackground,
                      borderColor: Colors.inputBackground,
                      marginBottom: 5,
                      paddingHorizontal: 15,
                    }}>
                    {selectedGender?.length > 0 ? (
                      <Text
                        style={{
                          fontSize: 16,
                          color: Colors.primaryBlue950,
                          fontWeight: '600',
                        }}>
                        {selectedGender}
                      </Text>
                    ) : (
                      <Text
                        style={{
                          fontSize: 16,
                          fontWeight: '600',
                          color: '#8A8A8A',
                        }}>
                        Gender
                      </Text>
                    )}
                    <Image
                      source={require('../../assets/dropdownIcon.png')}
                      style={{
                        width: 12,
                        height: 8,
                      }}
                    />
                  </TouchableOpacity>
                  <Text style={styles.instructionsText}>
                    Optional, to help match you with your preferred type of
                    listener
                  </Text>
                </View>
              )}

              {focusedInput != 'name' && (
                <View
                  style={
                    focusedInput == 'email'
                      ? styles.textInputContainer
                      : styles.textInputContainer
                  }>
                  <View style={styles.textInputWrapper}>
                    <TextInput
                      value={email}
                      placeholder="Email"
                      keyboardType="email-address"
                      placeholderTextColor="#8A8A8A"
                      onChangeText={text => handleEmailChange(text)}
                      style={styles.textInput}
                      onFocus={() => setFocusedInput('email')}
                      onBlur={() => setFocusedInput(null)}
                    />
                  </View>
                  {emailError ? (
                    <Text style={GlobalStyle.ErrorText}>
                      Invalid Email Address
                    </Text>
                  ) : (
                    <Text style={styles.instructionsText}>
                      Optional, for further communication
                    </Text>
                  )}
                </View>
              )}

              {focusedInput == null && (
                <View style={styles.textInputContainer}>
                  <TouchableOpacity
                    onPress={() => setShowLocationPopup(true)}
                    style={{
                      height: screenWidth / 8,
                      width: '100%',
                      flexDirection: 'row',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      alignContent: 'center',
                      alignSelf: 'center',
                      borderRadius: 12,
                      borderWidth: 1,
                      backgroundColor: Colors.inputBackground,
                      borderColor: Colors.inputBackground,
                      marginBottom: 5,
                      paddingHorizontal: 15,
                    }}>
                    {stateId && stateId > 0 ? (
                      <Text
                        style={{
                          fontSize: 16,
                          color: Colors.primaryBlue950,
                          fontWeight: '600',
                        }}>
                        {
                          stateList?.find(item => item.stateId == stateId)
                            ?.stateName
                        }
                      </Text>
                    ) : (
                      <Text
                        style={{
                          fontSize: 16,
                          fontWeight: '600',
                          color: '#8A8A8A',
                        }}>
                        Location
                      </Text>
                    )}
                    <Image
                      source={require('../../assets/dropdownIcon.png')}
                      style={{
                        width: 12,
                        height: 8,
                      }}
                    />
                  </TouchableOpacity>
                  <Text style={styles.instructionsText}>
                    Optional, to help match you with listeners closer to you
                  </Text>
                </View>
              )}

              <View
                style={{
                  width: '100%',
                  height: Platform.OS == 'ios' ? 120 : 80,
                  justifyContent: 'center',
                  alignItems: 'center',
                  borderTopWidth: 1,
                  borderColor: '#DDDDDD',
                  paddingLeft: 25,
                  paddingRight: 25,
                }}>
                <TouchableOpacity
                  style={[
                    GlobalStyle.fullBtn,
                    {
                      backgroundColor: Colors.primaryBlue400,
                      borderWidth: 0,
                    },
                  ]}
                  onPress={() => {
                    updateProfile();
                  }}>
                  <Text style={GlobalStyle.fullBtnText}>Save</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
};

const styles = StyleSheet.create({
  popupBackground: {
    height: windowHeight,
    backgroundColor: 'rgba(0,0,0,0.3)',
  },
  centeredView: {
    justifyContent: 'flex-start',
    alignItems: 'flex-start',
    marginTop: 40,
  },
  modalView: {
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    borderTopRightRadius: 20,
    borderTopLeftRadius: 20,
    position: 'absolute',
    width: '100%',
    backgroundColor: 'white',
    bottom: 0,
    alignItems: 'center',
    shadowColor: 'lightgrey',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 10,
  },
  modelContent: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    backgroundColor: 'white',
    borderRadius: 15,
    paddingBottom: 20,
  },
  textInputContainer: {
    marginBottom: 20,
    paddingLeft: 25,
    paddingRight: 25,
  },
  textInputContainerBottom: {
    width: '100%',
    bottom: 0,
    position: 'absolute',
    padding: 25,
    zIndex: 1,
    backgroundColor: 'lightgrey',
  },
  textInputWrapper: {
    height: screenWidth / 8,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    alignContent: 'center',
    alignSelf: 'center',
    borderRadius: 12,
    borderWidth: 1,
    backgroundColor: Colors.inputBackground,
    borderColor: Colors.inputBackground,
    marginBottom: 5,
  },
  textInput: {
    color: Colors.primaryBlue950,
    fontWeight: '600',
    paddingHorizontal: 15,
    height: screenWidth / 8,
    flex: 1,
    borderRadius: 5,
    borderWidth: 0,
    borderColor: 'transparent',
    textAlign: 'left',
    backgroundColor: 'transparent',
    lineHeight: 22,
    fontSize: 16,

    marginRight: 20,
  },
  instructionsText: { fontSize: 12, color: '#888888', fontWeight: '400' },
});
