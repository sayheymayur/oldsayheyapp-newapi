/**
 * @module AgoraUIKit
 */
import React from 'react';
import {Text, View} from 'react-native';
import RtcConfigure from './RtcConfigure';
import {
  PropsProvider,
  PropsInterface,
  Layout,
  AgoraUIKitProps,
} from './Contexts/PropsContext';
import LocalControls from './Controls/LocalControls';
// import GridVideo from './Views/GridVideo';
// import PinnedVideo from './Views/PinnedVideo';
// import RtmConfigure from './RtmConfigure';
import LocalUserContext from './Contexts/LocalUserContext';
// import PopUp from './Controls/Remote/RemoteMutePopUp';
import CallingScreenView from './Views/CallingScreen/CallingScreenView';
import ConnectingScreenView from './Views/CallingScreen/ConnectingScreenView';

/**
 * Agora UIKit component following the v3 props
 * @returns Renders the UIKit
 */
const AgoraUIKitv3: React.FC<PropsInterface> = (props) => {
  // console.log('listenerJoined===>',props.listenerJoined)
  // const {layout} = props.rtcProps;
  return (
    <PropsProvider value={props}>
      <View style={[containerStyle, props.styleProps?.UIKitContainer]}>
        <ConnectingScreenView data={props.data}/>
      {/* <Text style={{position:'absolute',color:'white',width:'100%',textAlign:'center',marginTop:'50%'}}>Connecting...</Text> */}
        <RtcConfigure key={props.rtcProps.channel} >
          <LocalUserContext>
            {/* {props.rtcProps.disableRtm ? (
              <>
                {layout === Layout.Grid ? <GridVideo /> : <PinnedVideo />}
                <LocalControls />
              </>
            ) : (
              <RtmConfigure>
                {layout === Layout.Grid ? <GridVideo /> : <PinnedVideo />}
                <LocalControls />
                <PopUp />
              </RtmConfigure>
            )} */}

{/* <RtmConfigure> */}
  <View style={{height:'100%',display:'flex',flexDirection:'column',justifyContent:'space-between'}}>
                <CallingScreenView timer={props.timer} listenerJoined={props.listenerJoined} data={props.data}/>
                
                <LocalControls />
                </View>
              {/* </RtmConfigure> */}
          </LocalUserContext>
        </RtcConfigure>
      </View>
    </PropsProvider>
  );
};

/**
 * Agora UIKit component
 * @returns Renders the UIKit
 */
const AgoraUIKit: React.FC<AgoraUIKitProps> = (props) => {
  const {rtcUid, rtcToken, rtmToken, rtmUid, ...restConnectonData} =
    props.connectionData;
  const adaptedProps: PropsInterface = {
    rtcProps: {
      uid: rtcUid,
      token: rtcToken,
      ...restConnectonData,
      ...props.settings,
      callActive: true,
    },
    rtmProps: {
      token: rtmToken,
      uid: rtmUid,
      ...restConnectonData,
      ...props.settings,
    },
  };

  return (
    <AgoraUIKitv3
    data={props.data}
    timer={props.timer}
    listenerJoined={props.anotherUserJoined}
      rtcProps={adaptedProps.rtcProps}
      rtmProps={adaptedProps.rtmProps}
      callbacks={props.rtcCallbacks}
      rtmCallbacks={props.rtmCallbacks}
      styleProps={props.styleProps}
    />
  );
};

const containerStyle = {backgroundColor: '#2E1730', flex: 1,position:'fixed'};

export default AgoraUIKit;
