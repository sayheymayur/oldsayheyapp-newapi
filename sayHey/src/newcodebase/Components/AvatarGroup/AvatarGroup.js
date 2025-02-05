import { Image, StyleSheet, View } from 'react-native';

const AvatarGroup = props => {
  return (
    <View style={styles.avatarWrapper}>
      {props.urls.map((url, index) => {
        return (
          <Image
            key={index}
            source={{ uri: url }}
            style={[styles.avatar, { zIndex: -index }]}
          />
        );
      })}
    </View>
  );
};

export default AvatarGroup;

const styles = StyleSheet.create({
  avatarWrapper: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatar: {
    width: 30,
    height: 30,
    borderRadius: 30,
    borderColor: 'white',
    borderWidth: 2,
    resizeMode: 'contain',
    marginRight: -10,
  },
});
