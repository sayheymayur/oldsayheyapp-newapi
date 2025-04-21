import { Dimensions, Image, StyleSheet, Text, View } from 'react-native';
import BackgroundBlue from '../../Components/Background/BackgroundBlue';
import { useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation } from '@react-navigation/native';
import { fontSize } from '../../../theme';
import Colors from '../../Styles/Colors';
import { s } from 'react-native-size-matters';
const { width, height } = Dimensions.get('window');

export default AppSplashScreen = () => {
  const navigation = useNavigation();

  useEffect(() => {
    setTimeout(() => {
      redirectScreen();
    }, 1000);
  }, []);

  const redirectScreen = async () => {
    let accessToken = await AsyncStorage.getItem('accessToken');
    console.log('accessToken', accessToken);
    if (accessToken?.length > 0) navigation.replace('BottomNavigation');
    else navigation.replace('UserMobileRegister');
  };
  return (
    <View style={styles.container}>
      <BackgroundBlue
        width={width}
        height={height}
        style={{ zIndex: -1, elevation: -1, position: 'absolute' }}
      />
      <Image
        source={require('../../assets/sayheyLogo1.png')}
        style={styles.logo}
      />
      <Text style={styles.subHeading}>It’s okay not to be okay</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,

    justifyContent: 'center',
    alignItems: 'center',
  },
  logo: {
    width: width * 0.6,
    height: width * 0.2,
  },
  subHeading: {
    fontSize: 20,
    color: Colors.primaryBlue950,
    fontWeight: '500',
    marginTop: 10,
  },
});
