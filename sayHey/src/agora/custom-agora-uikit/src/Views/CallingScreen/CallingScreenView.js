import React, { useState, useEffect } from 'react';
import {
  View,
  Image,
  TouchableOpacity,
  Text,
  SafeAreaView
} from 'react-native';
import FastImage from 'react-native-fast-image';
import { icons} from '../../../../theme';
import LrCommonStyle from '../../../../style/LrCommonStyle';
import styles from './style';


const CallingScreenView = props => {
 
  return (
    <SafeAreaView>
      <View style={[LrCommonStyle.mainViewStyle, LrCommonStyle.uIViewStyle,{height:'90%',borderRadius:0}]}>
        
        <View style={[styles.headerViewStyle,{justifyContent:'center'}]}>
          {/* <TouchableOpacity
            style={styles.btnBackTouchableStyle}
            onPress={() => {
              alert('back pressed')
            }}>
            <Image
              style={styles.backImgStyle}
              source={icons.ic_arrow_left}
              resizeMode={'contain'}
            />
          </TouchableOpacity> */}

<Image
              style={{width:15,height:15,marginRight:5}}
              source={require('./lock.png')}
              resizeMode={'contain'}
            />
          <Text style={{color:'white',fontWeight:'bold'}}>
            Secure & Safe
          </Text>
        
       
        </View>

        <View
          style={[
            LrCommonStyle.roundUIViewStyle,
            { height: '90%', paddingHorizontal: '3%',borderRadius:30,justifyContent:'center',alignItems:'center'},
          ]}>
              <View style={{textAlign:'center'}}>
            <Text
              style={[styles.nameTextStyle,{margin:'auto'}]}
              numberOfLines={1}
              ellipsizeMode="tail">
              {props.data.listenerName}
            </Text>
            
          </View>
          <View style={{textAlign:'center',margin:10}}>
            <Text
              style={[styles.nameTextStyle,{margin:'auto',color:'grey'}]}
              numberOfLines={1}
              ellipsizeMode="tail">
              {props.listenerJoined=="no"?"Ringing":new Date(props.timer * 1000).toISOString().substring(14, 19)}
            </Text>
            
          </View>
          <View style={styles.imgViewStyle}>
      
              <FastImage
                source={{
                  uri: props.data.profilePhoto,
                  priority: FastImage.priority.high,
                }}
                style={styles.imgStyle}
                resizeMode={FastImage.resizeMode.cover}></FastImage>
   
          </View>

          <View style={styles.starViewStyle}>
            
          </View>

        

 

         

        </View>
      </View>
    </SafeAreaView>
  );
};

export default CallingScreenView;
