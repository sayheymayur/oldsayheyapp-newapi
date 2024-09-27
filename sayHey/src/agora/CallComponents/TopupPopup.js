// To continue the the jobcard flow while adding customer request
import React, { useEffect, useState } from 'react';
import {
  Modal,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Dimensions,
  Image,
  ActivityIndicator
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const windowHeight = Dimensions.get('window').height;



const TopupPopup = ({topupDuration,closeTopupPopup}) => {



  return (
    <Modal
      animationType="slide"
      transparent={true}
      visible={true}
      onRequestClose={() => {
       closeTopupPopup()
      }}>
      <TouchableOpacity onPress={() => closeCurrentPopup()} style={styles.popupBackground}>
        <View style={styles.centeredView}>
          <View style={styles.modalView}>
          <View style={{width:'100%',backgroundColor:'white',padding:20,borderRadius:15,display:'flex',flexDirection:'column',justifyContent:'center',alignItems:'center'}}>
      <Text style={{color:'#616161',fontSize:14}}>Hurry up! Clock is ticking</Text>
      <Image source={require('../../../assets/images/timer.png')} style={{width:50,height:50,marginTop:20}}/>
      <Text style={{color:'#2E1730',textAlign:'center',padding:10,fontWeight:'bold',marginTop:20}}>only a minute to go...</Text>
      <TouchableOpacity onPress={()=>topupDuration()} style={{width:'90%', display:'flex',flexDirection:'row',justifyContent:'center',alignItems:'center',backgroundColor:'#2E1730',borderRadius:5,marginTop:20}}>
                        
                            <Text style={{color:'white',textAlign:'center',padding:10,fontWeight:'bold'}}>Top Up</Text>
                        </TouchableOpacity>
                        <TouchableOpacity onPress={()=>closeTopupPopup()} style={{display:'flex',flexDirection:'row',justifyContent:'center',alignItems:'center',borderRadius:5,marginTop:20}}>
                        <Text style={{color:'#2E1730',textAlign:'center',padding:10,fontWeight:'bold'}}>No Thanks</Text>
                        </TouchableOpacity>
          </View>
          </View>
        </View>
      </TouchableOpacity>
    </Modal>
  );
};

const styles = StyleSheet.create({
  popupBackground: {
    height: windowHeight,
    backgroundColor: 'rgba(0,0,0,0.3)',
  },
  proceedBtn: {
    width: '30%',
    height: 50,
    marginRight: 20,
    backgroundColor: 'blue',
    justifyContent: 'center',
    alignItems: 'center',
  },
  proceedBtnNo: {
    width: '30%',
    height: 50,
    marginRight: 20,
    borderWidth: 2,
    borderColor: 'blue',
    justifyContent: 'center',
    alignItems: 'center',
  },
  nextText: {
    fontWeight: 'bold',
    color: 'white',
  },
  centeredView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 40,
  },
  modalView: {
    width: '70%',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 20,
    position: 'absolute',
  
    backgroundColor: 'white',
    
    alignItems: 'center',
    shadowColor: 'lightgrey',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 10,
  },
  modalText: {
    color: 'black',
    padding: 30,
    paddingBottom: 10,
    textAlign: 'center',
    fontWeight: 'bold',
  },
});

export default TopupPopup