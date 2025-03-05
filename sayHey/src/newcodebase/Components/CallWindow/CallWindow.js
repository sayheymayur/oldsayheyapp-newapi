import { useEffect, useState } from 'react';
import Banner from './Banner';
import { Text, View } from 'react-native';
import CallFullWindow from './CallFullWindow';

export default CallWindow = props => {
  const [status, setStatus] = useState('Window');

  return (
    <>
      <Banner
        listenerDetails={props.listenerDetails}
        backToCall={() => setStatus('Window')}
      />

      {status == 'Window' && (
        <CallFullWindow
          minimiseWindow={() => setStatus('Banner')}
          listenerDetails={props.listenerDetails}
          sessionId={props.sessionId}
        />
      )}
    </>
  );
};
