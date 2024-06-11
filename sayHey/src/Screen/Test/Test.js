import { Button, StyleSheet, Text, View, } from 'react-native'
import React from 'react'
import axios from 'axios';
import Common from '../../data/common';
import AsyncStorage from '@react-native-async-storage/async-storage';

const Test = () => {

    const session = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJqdGkiOiJDNDEzQkU3Q0U2RDA0RURFOTM1NDI5NDBCNjE5QUQiLCJ1aWQiOiIxNTk1IiwiZXhwIjoxNzgxMDI5ODAwLCJpc3MiOiJodHRwczovL3NheWhleS5jby5pbi8iLCJhdWQiOiJodHRwczovL3NheWhleS5jby5pbi8ifQ.NYpY5WoBZaheIBd1HaQy4p_5ZohLkWSd9FonAyc2DvA'
    const getUserProfile = () => {
        // console.log("session", session)

        axios
            .get(`${Common.getURL()}sayhey/getUserProfile`, {
                headers: {
                    'content-type': 'application/json',
                    Authorization: `Bearer ${session}`,
                },
            })
            .then(res => {
                if (res.data.success === true) {
                    console.log("getUserProfile", res.data.data.userData)
                } else {
                    console.log("error")
                }
            })
    }


    const getUserData = () => {
        AsyncStorage.getItem('accessToken').then(session => {
            console.log("accessToken", session)

        });
    }

    return (
        <View>
            <Text>Test</Text>
            <Button title='getUserProfile' onPress={() => getUserProfile()} />
            <Button title='getUserData' onPress={() => getUserData()} />
        </View>
    )
}

export default Test

const styles = StyleSheet.create({})