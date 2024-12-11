import { useEffect, useState } from "react"
import { Text } from "react-native"
import AgoraVoiceCall from "./AgoraVoiceCall"
import { PermissionsAndroid, Platform } from 'react-native';

const AgoraVoiceCallScreen=()=>{
    const [token,setToken]=useState(null)

    useEffect(()=>{
        getPermission()
        generateAgoraToken()
    },[])

    const generateAgoraToken=()=>{
        const tokenUrl='https://agora-token-service-production-9363b.up.railway.app'
        const channel='testchannel123'
        const UID = 0;
        fetch(
        `${tokenUrl}/rtc/${channel}/publisher/uid/${UID}`,
        )
        .then((response) => {
            response.json().then((data) => {
            console.log('rtcToken',data.rtcToken)
            setToken(data.rtcToken)
            });
        })
        .catch(function (err) {
            console.log('Fetch Error generateAgoraToken', err);
        });
    }

    const getPermission = async () => {
        if (Platform.OS === 'android') {
            await PermissionsAndroid.requestMultiple([
                PermissionsAndroid.PERMISSIONS.RECORD_AUDIO,
            ]);
            console.log('getPermission called')
        }
    };

    return(<>
        { (token!=null) ?<AgoraVoiceCall token={token}/>:<Text>Generating token ...</Text>}
        </>
    )
}

export default AgoraVoiceCallScreen

