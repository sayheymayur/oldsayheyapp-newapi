import React, { useEffect, useRef, useState } from 'react';
import {
  ActivityIndicator,
  Button,
  Image,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

export default ListenerCallback = props => {
  const [loading, setLoading] = useState(false);
  const onClickJoin = () => {
    setLoading(true);
    props.joinCall();
  };
  return (
    <View
      style={{
        width: '100%',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 20,
        marginTop: 20,
      }}>
      <View
        style={{
          width: '100%',
          backgroundColor: 'white',
          elevation: 1,
          padding: 15,
          borderRadius: 15,
        }}>
        <View
          style={{
            display: 'flex',
            flexDirection: 'row',
            alignItems: 'center',
          }}>
          <Image
            source={{ uri: props.data.profilePhoto }}
            style={{ width: 60, height: 60, marginRight: 10 }}
          />
          <View>
            <Text
              style={{ fontWeight: 'bold', color: '#2E1730', fontSize: 16 }}>
              {props.data.fullName}
            </Text>
            <Text style={{ fontWeight: 'bold', marginTop: 5, fontSize: 14 }}>
              Incoming Call
            </Text>
          </View>
        </View>
        <View
          style={{
            marginTop: 20,
            display: 'flex',
            flexDirection: 'row',
            alignItems: 'center',
          }}>
          {!loading && (
            <TouchableOpacity
              onPress={() => onClickJoin()}
              style={{
                marginRight: 15,
                width: 80,
                backgroundColor: '#00B63E',
                borderRadius: 20,
              }}>
              <Text
                style={{
                  color: 'white',
                  textAlign: 'center',
                  padding: 8,
                  fontWeight: 'bold',
                }}>
                Join
              </Text>
            </TouchableOpacity>
          )}
          {!loading && (
            <TouchableOpacity
              onPress={() => props.declineCall()}
              style={{
                marginRight: 15,
                width: 100,
                borderBlockColor: '#2E1730',
                borderRadius: 20,
                borderWidth: 1,
              }}>
              <Text
                style={{
                  color: '#2E1730',
                  textAlign: 'center',
                  padding: 8,
                  fontWeight: 'bold',
                }}>
                Decline
              </Text>
            </TouchableOpacity>
          )}
          {loading && <ActivityIndicator size={24} color={'#2E1730'} />}
        </View>
      </View>
    </View>
  );
};
