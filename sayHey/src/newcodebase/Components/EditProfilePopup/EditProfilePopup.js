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
import SelectionPopup from '../SelectionPopup/SelectionPopup';
import { useState } from 'react';
const windowHeight = Dimensions.get('window').height;
const screenWidth = Dimensions.get('screen').width;

const genderData = {
  title: 'Select your gender',
  options: ['Male', 'Female', 'Others', 'Prefer not to say'],
};

export default EditProfilePopup = props => {
  const [showGenderSelectionPopup, setShowGenderSelectionPopup] =
    useState(false);
  const [selectedGender, setSelectedGender] = useState('');

  const handleGenderChange = value => {
    setSelectedGender(value);
    setShowGenderSelectionPopup(false);
  };

  return (
    <Modal animationType="slide" transparent={true} visible={true}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.popupBackground}>
        {showGenderSelectionPopup && (
          <SelectionPopup
            updateSelection={option => handleGenderChange(option)}
            selected={selectedGender}
            data={genderData}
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
                    autoFocus={true}
                  />
                </View>
                <Text style={styles.instructionsText}>
                  Optional, only if you want listeners to address you by your
                  name
                </Text>
              </View>

              <View style={styles.textInputContainer}>
                <View style={styles.textInputWrapper}>
                  <TextInput
                    placeholder="Age"
                    keyboardType="default"
                    placeholderTextColor="#8A8A8A"
                    onChangeText={text => console.log(text)}
                    style={styles.textInput}
                    autoFocus={true}
                  />
                </View>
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
                    autoFocus={true}
                  />
                </View>
                <Text style={styles.instructionsText}>
                  Optional, for further communication
                </Text>
              </View>

              <View style={styles.textInputContainer}>
                <View style={styles.textInputWrapper}>
                  <TextInput
                    placeholder="Location"
                    keyboardType="default"
                    placeholderTextColor="#8A8A8A"
                    onChangeText={text => console.log(text)}
                    style={styles.textInput}
                    autoFocus={true}
                  />
                </View>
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
