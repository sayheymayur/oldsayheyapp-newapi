import {
  Dimensions,
  View,
  StyleSheet,
  Text,
  TouchableOpacity,
  Image,
} from 'react-native';
import BackgroundBlue from '../Background/BackgroundBlue';
import AvatarGroup from '../AvatarGroup/AvatarGroup';
import Colors from '../../Styles/Colors';
import { useNavigation } from '@react-navigation/native';
import ListenerPreview from '../ListenerPreview/ListenerPreview';
const { width, height } = Dimensions.get('window');

const OnlineCallView = () => {
  const navigation = useNavigation();
  return (
    <View style={styles.container}>
      <BackgroundBlue
        width={width}
        height={height}
        style={{ zIndex: -1, elevation: -1, position: 'absolute' }}
      />
      <View style={{ justifyContent: 'center', alignItems: 'center' }}>
        <Text
          style={{
            fontWeight: '500',
            color: Colors.black,
            fontSize: 28,
          }}>
          Arun Mutha
        </Text>
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'center',
            alignItems: 'center',
          }}>
          <Image
            source={require('../../assets/onlineIcon.png')}
            style={{ width: 7, height: 7, marginRight: 5 }}
          />
          <Text
            style={{
              fontWeight: '500',
              color: Colors.black,
              fontSize: 16,
              marginTop: 15,
              marginBottom: 15,
            }}>
            Online just now
          </Text>
        </View>

        <Text
          style={{
            fontSize: 12,
            color: Colors.black,
            fontWeight: '500',
          }}>
          00 : 05
        </Text>
      </View>
      <View
        style={{
          justifyContent: 'center',
          alignItems: 'center',
        }}>
        <Image
          source={{ uri: 'https://placehold.co/100x100/orange/orange.jpg' }}
          style={{
            width: 150,
            height: 150,
            borderRadius: 150,
            borderColor: 'white',
            borderWidth: 2,
            resizeMode: 'contain',
          }}
        />
        <View
          style={{
            backgroundColor: '#E9F8FC',
            borderRadius: 8,
            padding: 20,

            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginTop: 20,
          }}>
          <View
            style={{
              width: '100%',
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'flex-start',
            }}>
            <View
              style={{
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'flex-start',
                alignItems: 'flex-start',
              }}>
              <Text
                style={{
                  fontSize: 16,
                  fontWeight: '500',
                  color: Colors.black,
                }}>
                Arun Muttha
              </Text>
              <View
                style={{
                  marginTop: 2,
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}>
                <Text
                  style={{
                    fontSize: 12,
                    fontWeight: '400',
                    color: Colors.black,
                  }}>
                  Male, 28 years
                </Text>
                <Image
                  source={require('../../assets/dotIcon1.png')}
                  style={{ width: 4, height: 4, marginLeft: 4, marginRight: 4 }}
                />
                <Text
                  style={{
                    fontSize: 12,
                    fontWeight: '400',
                    color: Colors.black,
                  }}>
                  297 people helped
                </Text>
              </View>
            </View>
            <View
              style={{
                display: 'flex',
                flexDirection: 'row',
                justifyContent: 'center',
                alignItems: 'center',
                backgroundColor: '#DDF3F6',
                padding: 4,
                paddingLeft: 6,
                paddingRight: 6,
                borderRadius: 4,
              }}>
              <Text
                style={{
                  marginRight: 5,
                  fontSize: 12,
                  fontWeight: 600,
                  color: Colors.primaryBlue950,
                }}>
                4.8
              </Text>
              <Image
                source={require('../../assets/starIcon.png')}
                style={{ width: 12, height: 12 }}
              />
            </View>
          </View>
          <View
            style={{
              width: '100%',
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'flex-start',
              marginTop: 15,
            }}>
            <Text
              style={{
                color: Colors.black,
                fontWeight: '400',
                fontSize: 12,
                textAlign: 'start',
                width: '100%',
              }}>
              I lost all my savings on stock trading, but managed to turn things
              around and get my life back. You can too!
            </Text>
          </View>
        </View>
      </View>
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-around',
          marginBottom: 50,
        }}>
        <View
          style={{
            backgroundColor: Colors.primaryGreen400,
            minWidth: 60,
            minHeight: 60,
            borderRadius: 60,
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
          }}>
          <Image
            source={require('../../assets/loudSpeakerIcon.png')}
            style={{ width: 18, height: 18 }}
          />
        </View>
        <View
          style={{
            backgroundColor: '#FFBCB8',
            minWidth: 60,
            minHeight: 60,
            borderRadius: 60,
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
          }}>
          <Image
            source={require('../../assets/endCallIcon.png')}
            style={{ width: 24, height: 9 }}
          />
        </View>
        <View
          style={{
            backgroundColor: Colors.primaryGreen400,
            minWidth: 60,
            minHeight: 60,
            borderRadius: 60,
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
          }}>
          <Image
            source={require('../../assets/microphoneIcon.png')}
            style={{ width: 14, height: 19 }}
          />
        </View>
      </View>
    </View>
  );
};

export default OnlineCallView;

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    width: width,
    height: height,
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    padding: width * 0.08,
  },
});
