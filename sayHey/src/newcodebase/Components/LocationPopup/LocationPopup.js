import {
  Dimensions,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import Colors from '../../Styles/Colors';
import { Pressable, ScrollView } from 'react-native-gesture-handler';
const windowHeight = Dimensions.get('window').height;

export default LocationPopup = props => {
  console.log('StateList', props.data);
  return (
    <View style={styles.popupBackground}>
      <View style={styles.container}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollViewContent}>
          <Text style={styles.text}>Select your state</Text>
          {props.data.map((item, index) => {
            return (
              <View key={index} style={styles.optionWrapper}>
                <TouchableOpacity
                  onPress={() => props.updateSelection(item.stateId)}>
                  <Image
                    source={
                      props.selected == item.stateId
                        ? require('../../assets/radioSelectedIcon.png')
                        : require('../../assets/radioUnselectedIcon.png')
                    }
                    style={styles.optionIcon}
                  />
                </TouchableOpacity>
                <Text style={styles.text}>{item.stateName}</Text>
              </View>
            );
          })}
        </ScrollView>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  popupBackground: {
    width: '100%',
    height: windowHeight,
    backgroundColor: 'rgba(0,0,0,0.3)',
    padding: 20,
    zIndex: 2,
    justifyContent: 'center',
    alignItems: 'center',
  },
  container: {
    backgroundColor: 'white',
    width: '95%', // Adjusted to avoid edge clipping
    maxHeight: '60%', // Added to limit the height of the popup
    borderRadius: 20,
    padding: 30,
  },
  scrollViewContent: {
    flexGrow: 1, // Ensures the ScrollView content can scroll properly
  },
  optionWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 20,
  },
  optionIcon: {
    width: 16,
    height: 16,
    marginRight: 10,
  },
  text: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.black,
  },
});
