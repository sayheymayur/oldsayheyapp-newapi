import { useState } from 'react';
import {
  Dimensions,
  Image,
  Modal,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import Colors from '../../Styles/Colors';
const windowHeight = Dimensions.get('window').height;

export default PostMenuPopup = props => {
  const [active, setActive] = useState('postDetails');
  return (
    <Modal animationType="slide" transparent={true} visible={true}>
      <View style={styles.popupBackground}>
        <TouchableOpacity
          onPress={() => props.closePopup()}
          style={{ flex: 1 }}>
          {/* A pressable area to close the popup */}
        </TouchableOpacity>
        <View style={styles.centeredView}>
          <View style={styles.modalView}>
            {active == 'postDetails' && (
              <View style={styles.modelContent}>
                <TouchableOpacity
                  onPress={() => props.closePopup()}
                  style={{
                    width: '100%',
                    flexDirection: 'row',
                    alignItems: 'flex-start',
                    justifyContent: 'flex-start',

                    marginBottom: 20,
                  }}>
                  <Image
                    source={require('../../assets/closeIcon1.png')}
                    style={{
                      width: 15,
                      height: 15,
                    }}
                  />
                </TouchableOpacity>
                <View style={styles.headerWrapper}>
                  <Image
                    source={{
                      uri: 'https://placehold.co/100x100/lightblue/lightblue.jpg',
                    }}
                    style={styles.avatar}
                  />
                  <View style={styles.listenerDataWrapper}>
                    <View
                      style={{
                        width: '100%',
                        flexDirection: 'row',
                        justifyContent: 'space-between',
                        alignItems: 'flex-start',
                      }}>
                      <View
                        style={{
                          flexDirection: 'row',
                          justifyContent: 'center',
                          alignItems: 'center',
                          marginBottom: 5,
                        }}>
                        <Text style={styles.listenerName}>Arun Muttha</Text>
                        <Image
                          source={require('../../assets/verifiedIcon.png')}
                          style={{ width: 12, height: 12 }}
                        />
                      </View>
                      <View
                        style={{
                          flexDirection: 'row',
                          justifyContent: 'center',
                          alignItems: 'center',
                        }}>
                        <Text style={styles.dateText}>now</Text>
                      </View>
                    </View>
                    <View>
                      <Text style={styles.commentText}>
                        sdfsdfsdf sdfsdfsdf sdfsdfsdf sdfsdfsdfsdfsd fsdfsdfs
                        dfsdfsdfsdfsdf sdfsdfsdf sfasdfas sdfsf sfadsf asdfsdfsa
                        dsa sfadssdaf sdfdsfsdfasd sdfdsf asdfsdf asdfsdf fdfsdf
                        asdfsdsd fsadfasdf
                      </Text>
                    </View>
                  </View>
                </View>

                <TouchableOpacity
                  onPress={() => setActive('deletePostSuccess')}
                  style={{
                    width: '100%',
                    flexDirection: 'row',
                    justifyContent: 'flex-start',
                    alignItems: 'center',
                    marginBottom: 20,
                  }}>
                  <Image
                    source={require('../../assets/deleteIcon.png')}
                    style={{ width: 16, height: 16, marginRight: 5 }}
                  />
                  <Text style={{ color: '#B3261E' }}>
                    Delete post (cannot be undone)
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={() => setActive('reportPostSuccess')}
                  style={{
                    width: '100%',
                    flexDirection: 'row',
                    justifyContent: 'flex-start',
                    alignItems: 'center',
                    marginBottom: 20,
                  }}>
                  <Image
                    source={require('../../assets/reportIcon.png')}
                    style={{ width: 16, height: 16, marginRight: 5 }}
                  />
                  <Text style={{ color: '#B3261E' }}>Report</Text>
                </TouchableOpacity>
              </View>
            )}

            {active == 'deletePostSuccess' && (
              <View style={styles.modelContent}>
                <TouchableOpacity
                  onPress={() => props.closePopup()}
                  style={{
                    width: '100%',
                    flexDirection: 'row',
                    alignItems: 'flex-start',
                    justifyContent: 'flex-start',

                    marginBottom: 20,
                  }}>
                  <Image
                    source={require('../../assets/closeIcon1.png')}
                    style={{
                      width: 15,
                      height: 15,
                    }}
                  />
                </TouchableOpacity>
                <Text
                  style={{
                    fontSize: 24,
                    fontWeight: 800,
                    color: Colors.black,
                  }}>
                  Post Deleted
                </Text>
              </View>
            )}

            {active == 'reportPostSuccess' && (
              <View style={styles.modelContent}>
                <TouchableOpacity
                  onPress={() => props.closePopup()}
                  style={{
                    width: '100%',
                    flexDirection: 'row',
                    alignItems: 'flex-start',
                    justifyContent: 'flex-start',

                    marginBottom: 20,
                  }}>
                  <Image
                    source={require('../../assets/closeIcon1.png')}
                    style={{
                      width: 15,
                      height: 15,
                    }}
                  />
                </TouchableOpacity>
                <View
                  style={{
                    width: '100%',
                    height: 80,
                    backgroundColor: '#E9F8FC',
                    borderRadius: 8,
                    marginBottom: 20,
                  }}></View>

                <Text
                  style={{
                    fontSize: 24,
                    fontWeight: 800,
                    color: Colors.black,
                    textAlign: 'left',
                    width: '100%',
                    marginBottom: 20,
                  }}>
                  Thank you for being wonderful
                </Text>
                <Text
                  style={{
                    fontSize: 16,
                    fontWeight: 400,
                    color: Colors.black,
                    textAlign: 'left',
                    width: '100%',
                    marginBottom: 20,
                  }}>
                  People like you keep SayHey a comfortable and safe space for
                  everyone
                </Text>
              </View>
            )}
          </View>
        </View>
      </View>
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
    padding: 25,
    paddingTop: 40,
    paddingBottom: 40,
    borderRadius: 15,
  },

  headerWrapper: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    borderWidth: 1,
    borderColor: '#F1F1F1',
    borderRadius: 8,
    padding: 10,
    marginBottom: 20,
  },
  avatar: {
    width: 40,
    height: 40,
    backgroundColor: 'black',
    borderRadius: 20,
    marginRight: 10,
  },
  listenerDataWrapper: {
    marginLeft: 10,
    flex: 1,
    flexDirection: 'column',
    justifyContent: 'flex-start',
    alignItems: 'flex-start',
  },
  listenerName: {
    marginRight: 5,
    fontSize: 16,
    fontFamily: 'Nunito-Regular',
    fontWeight: '700',
    color: Colors.black,
  },
  dateText: {
    marginRight: 10,
    fontSize: 14,
    fontWeight: '500',
    color: '#999999',
  },

  commentText: {
    fontSize: 14,
    color: Colors.black,
    fontWeight: '400',
  },
});
