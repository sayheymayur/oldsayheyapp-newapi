import { Image, Text, TouchableOpacity, View } from 'react-native';
import Colors from '../../Styles/Colors';
import GlobalStyle from '../../Styles/GlobalStyle';

const ListenerPreview = () => {
  return (
    <View
      style={{
        backgroundColor: '#E9F8FC',
        borderRadius: 8,
        padding: 20,
        marginBottom: 20,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        alignItems: 'center',
      }}>
      <View
        style={{
          width: '100%',
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
        }}>
        <Image
          source={require('../../assets/callIcon2.png')}
          style={{
            width: 40,
            height: 40,
            backgroundColor: 'black',
            borderRadius: 20,
            borderColor: 'black',
            borderWidth: 2,
          }}
        />
        <View
          style={{
            marginLeft: 10,
            width: '70%',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'flex-start',
            alignItems: 'flex-start',
          }}>
          <Text
            style={{ fontSize: 16, fontWeight: '500', color: Colors.black }}>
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
      <View style={{ marginTop: 20, marginBottom: 20 }}>
        <Text style={{ color: Colors.black, fontWeight: '400', fontSize: 12 }}>
          I lost all my savings on stock trading, but managed to turn things
          around and get my life back. You can too!
        </Text>
      </View>
      <View
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          width: '100%',
          flexDirection: 'row',
        }}>
        <TouchableOpacity
          style={[
            GlobalStyle.smallBtn,
            { backgroundColor: '#DDF3F6', width: '48%' },
          ]}>
          <Image
            source={require('../../assets/callIcon2.png')}
            style={{ width: 12, height: 12 }}
          />
          <Text
            style={{
              marginLeft: 10,
              fontSize: 12,
              fontWeight: '700',
              color: Colors.primaryBlue950,
            }}>
            Call Arun
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[
            GlobalStyle.smallBtn,
            { backgroundColor: '#DDF3F6', width: '48%' },
          ]}>
          <Image
            source={require('../../assets/chatIcon1.png')}
            style={{ width: 16, height: 16 }}
          />
          <Text
            style={{
              marginLeft: 10,
              fontSize: 12,
              fontWeight: '700',
              color: Colors.primaryBlue950,
            }}>
            Start a Chat
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default ListenerPreview;
