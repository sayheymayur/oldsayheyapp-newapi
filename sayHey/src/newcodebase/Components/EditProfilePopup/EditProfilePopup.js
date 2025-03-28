import {
  Dimensions,
  Image,
  KeyboardAvoidingView,
  Modal,
  Platform,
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
const windowHeight = Dimensions.get('window').height;
const screenWidth = Dimensions.get('screen').width;

const genderData = {
  title: 'Select your gender',
  options: ['Male', 'Female', 'Others', 'Prefer not to say'],
};

export default EditProfilePopup = props => {
  const [name, setName] = useState('');
  const [dob, setDob] = useState('');
  const [age, setAge] = useState('');
  const [email, setEmail] = useState('');
  const [stateId, setStateId] = useState(null);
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
        console.log('getUserProfile response', res.data);
        setName(res.data.data.userData.fullName);
        setStateList(res.data.data.stateList);
      })
      .catch(err => {
        console.log('getUserProfile error', err);
      });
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
    console.log('dob', new Date(value));
    // let dates = value;
    // let ageDate = Moment(dates, 'DD-MM-YYYY').format('YYYY-MM-DD');
    // var today = new Date();
    // var birthDate = new Date(ageDate);
    // var age_now = today.getFullYear() - birthDate.getFullYear();

    // console.log('age_now', age_now);
  };

  return (
    <Modal animationType="slide" transparent={true} visible={true}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.popupBackground}>
        {showGenderSelectionPopup && (
          <GenderPopup
            updateSelection={option => handleGenderChange(option)}
            selected={selectedGender}
            data={genderData}
          />
        )}

        {showLocationPopup && (
          <LocationPopup
            updateSelection={option => handleLocationChange(option)}
            selected={stateId}
            data={stateList}
          />
        )}

        {showDateSelectionPopup && (
          <DateTimePicker
            onChange={(event, value) => handleDobChange(value)}
            value={dob ? dob : new Date()}
          />
        )}
        <View style={{ flex: 1 }}>
          {/* A pressable area to close the popup */}
        </View>
        <View style={styles.centeredView}>
          <View style={styles.modalView}>
            <View style={styles.modelContent}>
              <TouchableOpacity
                onPress={() => props.closePopup()}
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
              <View style={styles.textInputContainer}>
                <View style={styles.textInputWrapper}>
                  <TextInput
                    placeholder="Name"
                    keyboardType="default"
                    placeholderTextColor="#8A8A8A"
                    onChangeText={text => console.log(text)}
                    style={styles.textInput}
                  />
                </View>
                <Text style={styles.instructionsText}>
                  Optional, only if you want listeners to address you by your
                  name
                </Text>
              </View>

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
                  {age?.length > 0 ? (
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
                <Text style={styles.instructionsText}>
                  Optional, to help match you with listeners closer to your age
                </Text>
              </View>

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

              <View style={styles.textInputContainer}>
                <View style={styles.textInputWrapper}>
                  <TextInput
                    placeholder="Email"
                    keyboardType="default"
                    placeholderTextColor="#8A8A8A"
                    onChangeText={text => console.log(text)}
                    style={styles.textInput}
                  />
                </View>
                <Text style={styles.instructionsText}>
                  Optional, for further communication
                </Text>
              </View>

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
                  {stateId ? (
                    <Text
                      style={{
                        fontSize: 16,
                        color: Colors.primaryBlue950,
                        fontWeight: '600',
                      }}>
                      {
                        stateList.find(item => item.stateId == stateId)
                          .stateName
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
                    console.log('save button pressed');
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
