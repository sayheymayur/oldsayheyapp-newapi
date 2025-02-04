import {
  Dimensions,
  Image,
  ScrollView,
  Text,
  Touchable,
  TouchableOpacity,
  View,
} from 'react-native';
import BackgroundBlue from '../../Components/Background/BackgroundBlue';
import Colors from '../../Styles/Colors';
import GlobalStyle from '../../Styles/GlobalStyle';
import { useState } from 'react';
import ListenerPreview from '../../Components/ListenerPreview/ListenerPreview';
import AvatarGroup from '../../Components/AvatarGroup/AvatarGroup';
import { useNavigation } from '@react-navigation/native';
const { width, height } = Dimensions.get('window');

const ListenersScreen = () => {
  const navigation = useNavigation();
  const [listenerData, setListenerData] = useState([
    {
      name: 'John Doe',
      age: 25,
    },
    {
      name: 'John Doe',
      age: 25,
    },
    {
      name: 'John Doe',
      age: 25,
    },
    {
      name: 'John Doe',
      age: 25,
    },
    {
      name: 'John Doe',
      age: 25,
    },
    {
      name: 'John Doe',
      age: 25,
    },
  ]);
  return (
    <ScrollView
      scrollEnabled={true}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{
        padding: width * 0.08,
        minHeight: 1800,
        backgroundColor: 'white',
      }}>
      <BackgroundBlue
        width={width}
        height={height}
        style={{ zIndex: -1, elevation: -1, position: 'absolute' }}
      />
      <View>
        <Text
          style={{
            flex: 1,
            flexDirection: 'row',
          }}>
          <Text
            style={{
              fontFamily: 'Nunito-Regular',
              fontWeight: '800',
              color: Colors.black,
              fontSize: 32,
            }}>
            Connect with a real person
          </Text>
          <AvatarGroup
            urls={[
              'https://placehold.co/100x100/orange/orange.jpg',
              'https://placehold.co/100x100/blue/blue.jpg',
              'https://placehold.co/100x100/green/green.jpg',
            ]}
          />
        </Text>
        <Text
          style={{
            fontWeight: '400',
            color: Colors.black,
            fontSize: 16,
            marginTop: 15,
            marginBottom: 15,
          }}>
          Let us match you with someone who understands you perfectly, and who
          reaaallly listens.
        </Text>
        <View
          style={{
            display: 'flex',
            flexDirection: 'row',
            justifyContent: 'flex-start',
          }}>
          <TouchableOpacity
            onPress={() => navigation.navigate('MatchListenerScreen')}
            style={[
              GlobalStyle.halfBtn,
              {
                width: width * 0.5,
                borderWidth: 0,
                backgroundColor: Colors.primaryGreen400,
              },
            ]}>
            <Image
              source={require('../../assets/callIcon1.png')}
              style={{ width: 16, height: 16 }}
            />
            <Text
              style={{
                marginLeft: 10,
                fontSize: 16,
                fontWeight: '700',
                color: '#1A4733',
              }}>
              Find a Friendly Voice
            </Text>
          </TouchableOpacity>
        </View>
      </View>
      <View>
        <Text
          style={{
            fontWeight: '400',
            color: Colors.black,
            fontSize: 16,
            marginTop: 30,
            marginBottom: 15,
          }}>
          Prefer to choose? Browse our diverse community of listeners, each with
          unique stories
        </Text>
      </View>
      <View>
        {listenerData.map((item, index) => {
          return <ListenerPreview key={index} />;
        })}
      </View>
    </ScrollView>
  );
};

export default ListenersScreen;
