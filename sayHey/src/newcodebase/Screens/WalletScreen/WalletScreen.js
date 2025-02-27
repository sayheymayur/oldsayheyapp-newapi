import {
  Dimensions,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ScrollView,
  SafeAreaView,
  Image,
  TextInput,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Colors from '../../Styles/Colors';
import { useState } from 'react';
import GlobalStyle from '../../Styles/GlobalStyle';
import TransactionList from '../../Components/TransactionList/TransactionList';
const { width, height } = Dimensions.get('window');

export default WalletScreen = () => {
  const navigation = useNavigation();
  const [activeTab, setActiveTab] = useState('forYou');

  return (
    <SafeAreaView style={styles.container}>
      {/* Scrollable Content */}
      <View style={styles.contentWrapper}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}>
          <View style={styles.headerContainer}>
            <TouchableOpacity onPress={() => navigation.goBack()}>
              <Image
                source={require('../../assets/goBackIcon.png')}
                style={{ width: 16, height: 12, marginRight: 10 }}
              />
            </TouchableOpacity>
            <Text
              style={{ fontSize: 16, fontWeight: '500', color: Colors.black }}>
              Wallet
            </Text>
          </View>

          <View style={styles.balanceContainer}>
            <Text
              style={{ fontSize: 48, fontWeight: 400, color: Colors.black }}>
              ₹200
            </Text>
            <Text
              style={{
                fontSize: 14,
                fontWeight: 500,
                color: Colors.primaryBlue950,
              }}>
              Available balance. Last recharged ---- ago.
            </Text>
          </View>

          <View style={styles.actionContainer}>
            <TouchableOpacity
              style={[
                GlobalStyle.halfBtn,
                { width: '30%', backgroundColor: Colors.primaryGreen400 },
              ]}>
              <Text
                style={{ fontWeight: '700', fontSize: 16, color: '#1A4733' }}>
                Add ₹200
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                GlobalStyle.halfBtn,
                { width: '30%', backgroundColor: Colors.primaryGreen400 },
              ]}>
              <Text
                style={{ fontWeight: '700', fontSize: 16, color: '#1A4733' }}>
                Add ₹500
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                GlobalStyle.halfBtn,
                { width: '30%', backgroundColor: Colors.primaryGreen400 },
              ]}>
              <Text
                style={{ fontWeight: '700', fontSize: 16, color: '#1A4733' }}>
                Add Money
              </Text>
            </TouchableOpacity>
          </View>

          <View style={styles.bannerContainer}>
            <View
              style={{
                height: 50,
                width: 50,
                backgroundColor: Colors.primaryBlue300,
                borderRadius: 8,
                marginRight: 15,
              }}></View>
            <Text
              style={{
                flex: 1,
                fonsize: 14,
                fontWeight: 500,
                color: Colors.primaryBlue950,
              }}>
              Get an additional 20% bonus on every recharge of ₹100 and above.
              Offer ends soon!
            </Text>
          </View>

          <TransactionList />
        </ScrollView>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
  },

  contentWrapper: {
    flex: 1,
  },
  scrollContent: {
    paddingVertical: 0,
  },
  headerContainer: {
    marginTop: 20,
    flexDirection: 'row',
    alignItems: 'center',

    paddingHorizontal: width * 0.08,
  },
  balanceContainer: {
    padding: width * 0.08,
  },
  actionContainer: {
    paddingHorizontal: width * 0.08,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  bannerContainer: {
    backgroundColor: Colors.primaryBlue200,
    margin: 25,
    marginHorizontal: width * 0.08,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'flex-start',
    borderRadius: 9,
  },
});
