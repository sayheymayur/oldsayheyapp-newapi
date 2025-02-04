import {
  Dimensions,
  View,
  StyleSheet,
  Text,
  TouchableOpacity,
  Image,
} from 'react-native';
import BackgroundBlue from '../../Components/Background/BackgroundBlue';
import AvatarGroup from '../../Components/AvatarGroup/AvatarGroup';
import Colors from '../../Styles/Colors';
import { useNavigation } from '@react-navigation/native';
import { useState } from 'react';
import MatchListenerLoader from '../../Components/MatchListenerLoader/MatchListenerLoader';
import OnlineCallView from '../../Components/OnlineCallView/OnlineCallView';
const { width, height } = Dimensions.get('window');

const MatchListenerScreen = () => {
  const navigation = useNavigation();
  const [loading, setLoading] = useState(true);

  return <>{loading ? <MatchListenerLoader /> : <OnlineCallView />}</>;
  //   return (
  //     <View style={styles.container}>
  //       <BackgroundBlue
  //         width={width}
  //         height={height}
  //         style={{ zIndex: -1, elevation: -1, position: 'absolute' }}
  //       />
  //       <View>
  //         <TouchableOpacity
  //           onPress={() => navigation.goBack()}
  //           style={{ marginBottom: 20 }}>
  //           <Image
  //             source={require('../../assets/closeIcon1.png')}
  //             style={{ width: 14, height: 14 }}
  //           />
  //         </TouchableOpacity>
  //         <Text
  //           style={{
  //             fontFamily: 'Nunito-Regular',
  //             fontWeight: '800',
  //             color: Colors.black,
  //             fontSize: 32,
  //           }}>
  //           Give us a sec
  //         </Text>

  //         <Text
  //           style={{
  //             fontWeight: '400',
  //             color: Colors.black,
  //             fontSize: 16,
  //             marginTop: 15,
  //             marginBottom: 15,
  //           }}>
  //           We’re figuring out who’s the best match for you from our community of
  //           expertly trained listeners
  //         </Text>
  //         <View
  //           style={{
  //             display: 'flex',
  //             flexDirection: 'row',
  //             justifyContent: 'flex-start',
  //             alignItems: 'center',
  //           }}>
  //           <AvatarGroup
  //             urls={[
  //               'https://placehold.co/100x100/orange/orange.jpg',
  //               'https://placehold.co/100x100/lightblue/lightblue.jpg',
  //               'https://placehold.co/100x100/green/green.jpg',
  //               'https://placehold.co/100x100/purple/purple.jpg',
  //               'https://placehold.co/100x100/brown/brown.jpg',
  //             ]}
  //           />
  //           <Text
  //             style={{
  //               marginLeft: 15,
  //               fontSize: 12,
  //               color: Colors.black,
  //               fontWeight: '500',
  //             }}>
  //             + 600 more
  //           </Text>
  //         </View>
  //       </View>
  //       <View style={{ justifyContent: 'center', alignItems: 'center' }}>
  //         <View
  //           style={{
  //             backgroundColor: '#DEF3F7',
  //             minWidth: 150,
  //             minHeight: 150,
  //             borderRadius: 150,
  //           }}></View>
  //       </View>
  //       <View
  //         style={{
  //           flexDirection: 'row',
  //           justifyContent: 'space-around',
  //           marginBottom: 50,
  //         }}>
  //         <View
  //           style={{
  //             backgroundColor: '#DEF3F7',
  //             minWidth: 60,
  //             minHeight: 60,
  //             borderRadius: 60,
  //           }}></View>
  //         <View
  //           style={{
  //             backgroundColor: '#DEF3F7',
  //             minWidth: 60,
  //             minHeight: 60,
  //             borderRadius: 60,
  //           }}></View>
  //         <View
  //           style={{
  //             backgroundColor: '#DEF3F7',
  //             minWidth: 60,
  //             minHeight: 60,
  //             borderRadius: 60,
  //           }}></View>
  //       </View>
  //     </View>
  //   );
};

export default MatchListenerScreen;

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
