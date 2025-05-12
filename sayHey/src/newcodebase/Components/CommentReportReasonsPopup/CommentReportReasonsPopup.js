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
import AsyncStorage from '@react-native-async-storage/async-storage';
import { BaseUrl } from '../../Api/Url';
import { useEffect, useState } from 'react';
import axios from 'axios';
const windowHeight = Dimensions.get('window').height;

const reportReasonData = {
  title: 'Reason for reporting',
  options: ['Reason1', 'Reason2', 'Reason3', 'Reason4'],
};

export default CommentReportReasonsPopup = props => {
  console.log('CommentReportReasonsPopup props', props);
  const [userId, setUserId] = useState(null);
  const [postReportMasterList, setPostReportMasterList] = useState([]);
  const [selectedReportOption, setSelectedReportOption] = useState(null);

  useEffect(() => {
    getPostReportMaster();
  }, []);

  const getPostReportMaster = async () => {
    console.log('getPostReportMaster api called', BaseUrl);
    let userId = await AsyncStorage.getItem('userId');
    setUserId(userId);
    let userToken = await AsyncStorage.getItem('accessToken');

    await axios
      .get(BaseUrl + 'sayhey/getPostReportMaster', {
        headers: {
          'content-type': 'application/json',
          Authorization: `Bearer ${userToken}`,
        },
      })
      .then(res => {
        if (res.data.success === true) {
          console.log(
            'getPostReportMaster api response ',
            typeof res.data.data,
          );
          setPostReportMasterList(res.data.data);
        }
      })
      .catch(err => {
        console.log('getPostReportMaster api error ', err);
      });
  };

  const submitReport = async (id, description) => {
    setSelectedReportOption(id);
    let userToken = await AsyncStorage.getItem('accessToken');
    const params = {
      postId: props.data.postId,
      reportMasterId: id,
      postCommentId: props.data.postCommentId,
      remark: description,
    };
    console.log('submitReport for comment params', params);
    await axios
      .post(`${BaseUrl}sayhey/reportPost`, params, {
        headers: {
          'content-type': 'application/json',
          Authorization: `Bearer ${userToken}`,
        },
      })
      .then(res => {
        if (res.data.success === true) {
          console.log('api response ', res.data);
          alert('Comment reported successfully');
          props.onReportSuccess();
        }
      })
      .catch(err => {
        console.log('api error ', err);
      });
  };

  return (
    <Modal onRequestClose={() => props.closePopup()} transparent={true}>
      <Pressable
        onPress={() => props.closePopup()}
        style={styles.popupBackground}>
        <View style={styles.container}>
          <Text style={styles.text}>Report Reason</Text>
          {postReportMasterList.length > 0 &&
            postReportMasterList.map((item, index) => {
              return (
                <TouchableOpacity
                  onPress={() =>
                    submitReport(item.reportMasterId, item.reportDesc)
                  }
                  key={index}
                  style={styles.optionWrapper}>
                  <Image
                    source={
                      selectedReportOption == item.reportMasterId
                        ? require('../../assets/radioSelectedIcon.png')
                        : require('../../assets/radioUnselectedIcon.png')
                    }
                    style={styles.optionIcon}
                  />

                  <Text style={styles.text}>{item.reportDesc}</Text>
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
