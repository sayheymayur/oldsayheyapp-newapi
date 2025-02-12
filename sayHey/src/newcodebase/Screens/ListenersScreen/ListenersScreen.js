import {
  Dimensions,
  Image,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  Touchable,
  TouchableOpacity,
  View,
} from 'react-native';
import BackgroundBlue from '../../Components/Background/BackgroundBlue';
import Colors from '../../Styles/Colors';
import GlobalStyle from '../../Styles/GlobalStyle';
import { useEffect, useState } from 'react';
import ListenerPreview from '../../Components/ListenerPreview/ListenerPreview';
import AvatarGroup from '../../Components/AvatarGroup/AvatarGroup';
import { useNavigation } from '@react-navigation/native';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { BaseUrl } from '../../Api/Url';
import ListenerDetailsPopup from '../../Components/ListenerDetailsPopup/ListenerDetailsPopup';
const { width, height } = Dimensions.get('window');

const ListenersScreen = () => {
  const navigation = useNavigation();
  const [listenerData, setListenerData] = useState([]);
  const [selectedListenerDetails, setSelectedListenerDetails] = useState(null);
  useEffect(() => {
    getListeners();
  }, []);

  const getListeners = async () => {
    let userToken = await AsyncStorage.getItem('accessToken');
    axios
      .get(BaseUrl + 'sayhey/GetActiveListenerList', {
        headers: {
          'content-type': 'application/json',
          Authorization: `Bearer ${userToken}`,
        },
      })
      .then(async response => {
        if (response.data.success == true) {
          // console.log('listenersData', response.data.data);
          let availableListeners = response.data.data.filter(
            i => i.availStatus == 3,
          );
          setListenerData(availableListeners);
        }
      })
      .catch(error => {
        console.log('getListeners api error', error);
      });
  };

  const onClickCallBtn = async item => {
    console.log('selected listener', item);
    setSelectedListenerDetails(item);
  };
  const onRefresh = async () => {
    console.log('onrefresh called');
  };
  return (
    <ScrollView
      scrollEnabled={true}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.container}>
      <BackgroundBlue
        width={width}
        height={height}
        style={{ zIndex: -1, elevation: -1, position: 'absolute' }}
      />
      {selectedListenerDetails && (
        <ListenerDetailsPopup
          OnRefresh={() => onRefresh()}
          listenerData={selectedListenerDetails}
          closePopup={() => setSelectedListenerDetails(null)}
        />
      )}
      <View>
        <Text style={styles.headingWrapper}>
          <Text style={styles.headingText}>Connect with a real person</Text>
          <AvatarGroup
            urls={[
              'https://placehold.co/100x100/orange/orange.jpg',
              'https://placehold.co/100x100/blue/blue.jpg',
              'https://placehold.co/100x100/green/green.jpg',
            ]}
          />
        </Text>
        <Text style={styles.paragraphText}>
          Let us match you with someone who understands you perfectly, and who
          reaaallly listens.
        </Text>
        <View style={styles.btnContainer}>
          <TouchableOpacity
            onPress={() => navigation.navigate('MatchListenerScreen')}
            style={[
              GlobalStyle.halfBtn,
              {
                width: width * 0.5,
                minWidth: 220,
                borderWidth: 0,
                backgroundColor: Colors.primaryGreen400,
              },
            ]}>
            <Image
              source={require('../../assets/callIcon1.png')}
              style={{ width: 16, height: 16 }}
            />
            <Text style={styles.btnText}>Find a Friendly Voice</Text>
          </TouchableOpacity>
        </View>
      </View>
      <View>
        <Text style={[styles.paragraphText, { marginTop: 30 }]}>
          Prefer to choose? Browse our diverse community of listeners, each with
          unique stories
        </Text>
      </View>
      <View>
        {listenerData.map((item, index) => {
          return (
            <ListenerPreview
              key={index}
              listenerDetails={item}
              onClickCallBtn={listenerDetails =>
                onClickCallBtn(listenerDetails)
              }
            />
          );
        })}
      </View>
    </ScrollView>
  );
};

export default ListenersScreen;

const styles = StyleSheet.create({
  container: {
    padding: width * 0.08,
    minHeight: 1200,
    backgroundColor: 'white',
    paddingTop: Platform.OS == 'ios' ? width * 0.08 * 2 : width * 0.08,
  },
  headingWrapper: {
    flex: 1,
    flexDirection: 'row',
  },
  headingText: {
    fontFamily: 'Nunito-Regular',
    fontWeight: '800',
    color: Colors.black,
    fontSize: 32,
  },
  paragraphText: {
    fontWeight: '400',
    color: Colors.black,
    fontSize: 16,
    marginTop: 15,
    marginBottom: 15,
  },
  btnContainer: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'flex-start',
  },
  btnText: {
    marginLeft: 10,
    fontSize: 16,
    fontWeight: '700',
    color: '#1A4733',
  },
});
