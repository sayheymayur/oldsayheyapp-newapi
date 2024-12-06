import { useEffect, useState } from "react"
import { Text } from "react-native"
import AgoraVoiceCall from "./AgoraVoiceCall"

const AgoraVoiceCallScreen=()=>{
    const [token,setToken]=useState(null)

    useEffect(()=>{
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

    return(<>
        { (token!=null) ?<AgoraVoiceCall/>:<Text>Generating token ...</Text>}
        </>
    )
}

export default AgoraVoiceCallScreen