import appsFlyer from 'react-native-appsflyer';

export const appsFlyerConfig = () => {
  appsFlyer.initSdk(
    {
      devKey: 'kaUSVVhBENtxQoVbuuTsfG',
      isDebug: false,
      appId: 'kaUSVVhBENtxQoVbuuTsfG',
      onInstallConversionDataListener: true, //Optional
      onDeepLinkListener: true, //Optional
      timeToWaitForATTUserAuthorization: 10 //for iOS 14.5
    },
    (result) => {
      console.log("appsFlyerConfig", result);
      // logAddToCartEvent()
    },
    (error) => {
      console.error("appsFlyerConfig", error);
    }
  );
}

const values = {
  "af_view_cart": "af_view_cart",
}
const name = "danish"

export function AFLogEvent() {
  appsFlyer.logEvent(name, values, null, null);
}

const eventName = 'af_add_to_cart';
const eventValues = {
  af_content_id: 'id123',
  af_currency: 'USD',
  af_revenue: '2',
};

const logAddToCartEvent = () => {
  console.log("logAddToCartEvent")

  appsFlyer.logEvent(
    eventName,
    eventValues,
    (res) => {
      console.log('Event logged successfully:', res);
    },
    (err) => {
      console.error('Error logging event:', err);
    }
  );
};



export const logSignupEvent = (mobileNumber) => {
  const eventName = 'af_signup';
  const eventValues = {
    af_mobileNumber: mobileNumber, // Replace with actual user ID
    af_event_time: new Date().toISOString(),
  };

  appsFlyer.logEvent(eventName, eventValues, (result) => {
    console.log('Signup event logged:', result);
  }, (error) => {
    console.error('Error logging signup event:', error);
  });
};

// Function to log login event
export  const logLoginEvent = (mobileNumber) => {
  console.log("logLoginEvent_Hit")
  const eventName = 'af_login';
  const eventValues = {
    af_mobileNumber: mobileNumber, // Replace with actual user ID
    af_event_time: new Date().toISOString(),
  };

  appsFlyer.logEvent(eventName, eventValues, (result) => {
    console.log('Login event logged:', result);
  }, (error) => {
    console.error('Error logging login event:', error);
  });
};
