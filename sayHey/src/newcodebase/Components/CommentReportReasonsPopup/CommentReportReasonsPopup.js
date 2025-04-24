import {
  Dimensions,
  Image,
  Modal,
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import Colors from '../../Styles/Colors';
const windowHeight = Dimensions.get('window').height;

const reportReasonData = {
  title: 'Reason for reporting',
  options: ['Reason1', 'Reason2', 'Reason3', 'Reason4'],
};

export default CommentReportReasonsPopup = props => {
  return (
    <Modal>
      <Pressable
        onPress={() => props.closePopup()}
        style={styles.popupBackground}>
        <View style={styles.container}>
          <Text style={styles.text}>Report Reason</Text>
          {reportReasonData.options.map(item => {
            return (
              <TouchableOpacity
                onPress={() => alert('Api yet to be integrated')}
                style={styles.optionWrapper}>
                <Image
                  source={
                    props.selected == item
                      ? require('../../assets/radioSelectedIcon.png')
                      : require('../../assets/radioUnselectedIcon.png')
                  }
                  style={styles.optionIcon}
                />
                <Text style={styles.text}>{item}</Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </Pressable>
    </Modal>
  );
};

const styles = StyleSheet.create({
  popupBackground: {
    display: 'flex',
    position: 'absolute',
    top: 0,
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
    width: '100%',
    borderRadius: 20,
    padding: 30,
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
