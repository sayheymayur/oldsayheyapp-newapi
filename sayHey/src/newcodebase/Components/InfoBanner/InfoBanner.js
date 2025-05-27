import React, { useEffect, useState } from 'react';
import {
  View,
  StyleSheet,
  Text,
  Dimensions,
  ActivityIndicator,
  Linking,
} from 'react-native';
import { ImageSlider } from '@pembajak/react-native-image-slider-banner';
import database from '@react-native-firebase/database';

const screenWidth = Dimensions.get('screen').width;

const imageBannerData = [
  {
    id: 1,
    img: 'https://api.sayhey.co.in/banner/banner_1.jpeg',
  },
  {
    id: 2,
    img: 'https://api.sayhey.co.in/banner/banner_2.jpeg',
  },
  {
    id: 3,
    img: 'https://api.sayhey.co.in/banner/banner_3.jpeg',
  },
  {
    id: 4,
    img: 'https://api.sayhey.co.in/banner/banner_4.jpeg',
  },
];

const InfoBanner = () => {
  const [imagesData, setImagesData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const imageRef = database().ref('/banners');
    imageRef.on('value', snapshot => {
      const data = snapshot.val();

      const imagesArray = data
        ? Object.keys(data).map(key => {
            return { id: key, urls: data[key].url };
          })
        : [];
      setImagesData(imagesArray);
    });

    // Clean up the listener on unmount
    return () => imageRef.off('value');
  }, []);

  const convertToDirectLink = url => {
    const match = url?.match(/\/d\/(.*?)\//);
    if (match && match[1]) {
      return `https://drive.google.com/uc?export=view&id=${match[1]}`;
    }
    return url;
  };

  const convertedLinks = imagesData.map(item => ({
    id: item.id,
    img: convertToDirectLink(item.urls),
  }));

  useEffect(() => {
    if (convertedLinks.length > 0) {
      setLoading(false);
    }
  }, [convertedLinks]);

  return (
    <View style={styles.container}>
      <ImageSlider
        data={imageBannerData}
        autoPlay={true}
        timer={2000}
        showIndicator={false}
        preview={false}
        caroselImageStyle={{
          resizeMode: 'cover',
          borderRadius: 16,
          height: 100,
          width: screenWidth / 1.05,
        }}
        indicatorContainerStyle={styles.container}
        onClick={() => Linking.openURL('https://sayhey.co.in/')}
      />
      {/* {loading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#0000ff" />
          <Text>Loading...</Text>
        </View>
      ) : (
        <ImageSlider
          data={convertedLinks}
          autoPlay={true}
          timer={2000}
          showIndicator={false}
          preview={false}
          caroselImageStyle={{
            resizeMode: 'cover',
            borderRadius: 16,
            height: 100,
            width: screenWidth / 1.05,
          }}
          indicatorContainerStyle={styles.container}
          onClick={() => Linking.openURL('https://sayhey.co.in/')}
        />
      )} */}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFF',
    marginTop: 12,
    borderRadius: 16,
    height: 100,
    width: screenWidth / 1.05,
    marginHorizontal: 10,
    borderColor: '#eee',
  },
  loadingContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    height: 100,
    width: screenWidth / 1.05,
  },
});

export default InfoBanner;
