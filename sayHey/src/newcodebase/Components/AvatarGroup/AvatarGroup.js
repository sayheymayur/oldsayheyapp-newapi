import { Image, View } from 'react-native';

const AvatarGroup = props => {
  return (
    <View
      style={{
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
      }}>
      {props.urls.map((url, index) => {
        return (
          <Image
            key={index}
            source={{ uri: url }}
            style={{
              width: 30,
              height: 30,
              borderRadius: 30,
              borderColor: 'white',
              borderWidth: 2,
              resizeMode: 'contain',
              marginRight: -10,
              zIndex: -index,
            }}
          />
        );
      })}
    </View>
  );
};

export default AvatarGroup;
