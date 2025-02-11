import {
  Linking,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import Colors from '../../Styles/Colors';

export default AgreementInfo = () => {
  return (
    <View style={styles.container}>
      <View>
        <Text style={styles.unpressableText}>
          By proceeding, you agree to our super straightforward
        </Text>
      </View>
      <TouchableOpacity
        onPress={() => Linking.openURL('https://sayhey.co.in/terms/')}>
        <Text style={styles.pressableText}>&nbsp;terms</Text>
      </TouchableOpacity>
      <View>
        <Text style={styles.unpressableText}>&nbsp;and&nbsp;</Text>
      </View>
      <TouchableOpacity
        onPress={() => Linking.openURL('https://sayhey.co.in/privacy/')}>
        <Text
          style={{
            fontSize: 10,
            fontWeight: '800',
            color: Colors.agreementText,
          }}>
          privacy policy.
        </Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
  },
  unpressableText: {
    fontSize: 10,
    fontWeight: '500',
    color: Colors.agreementText,
  },
  pressableText: {
    fontSize: 10,
    fontWeight: '800',
    color: Colors.agreementText,
  },
});
