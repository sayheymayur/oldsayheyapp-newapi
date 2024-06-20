import { db } from '../../../firebase';
import {
  collection,
  addDoc,
  setDoc,
  getDoc,
  getDocs,
  doc,
  query,
  orderBy,
  onSnapshot,
  Timestamp,
} from 'firebase/firestore';

import { getUser } from '../../../utils/user';
import { parseTimeStamp } from '../../../utils/chat';

import * as fdb from '../../../utils/firestore';
import axios from 'axios';

import { AsyncStorage } from 'react-native';

let notifAPI = `http://localhost:7070/chatnotification`;

export class Chat {
  constructor(
    user,
    userToken,
    listener,
    duration = 5,
    updateTimeCb,
    startedAt?,
  ) {
    if (listener && userToken) {
      this.user = user;
      this.userToken = userToken;
      this.listener = listener;
      this.id = listener.userId + '@' + user.userId;
      this.created = new Date();
      this.started = startedAt ? startedAt : false;

      this.timePassed = 0;
      this.timer = null;
      this.chatDuration = duration * 60;

      this.updateTimeCb = updateTimeCb;
      //  this.__init__();
    } else {
      // PASS EXISTING CHAT OBJECT AS USER TO RESUME CHAT
      this.user = user.user;
      this.userToken = user.userToken;

      this.listener = user.listener;
      this.id = user.id;
      this.sessionId = user.sessionId;
      this.created = user.created;
      this.started = user.startedAt;
      this.fcmTokens = user.fcmTokens;

      this.timePassed = user.timePassed;
      if (user.timer) clearInterval(user.timer);
      this.timer = null;
      this.chatDuration = user.chatDuration;

      this.updateTimeCb = userToken; // in resume case, userToken should be the callback
      this.__load__();
    }
  }

  async __init__() {
    try {
      this.log(`New Chat Initiated (${this.id})`);
      await this.updateSession('init');

      // fdb.updateFcmToken(this.user);
      // fdb.updateFcmToken(this.listener);
      fdb.updateUserChat('pending', this.user, this.listener, this.id);
      let userFcmTokens = await fdb.getTargetFcmToken(this.user);
      let listenerFcmTokens = await fdb.getTargetFcmToken(this.listener);

      this.fcmTokens = {};

      this.fcmTokens[this.user.userId] = userFcmTokens;
      this.fcmTokens[this.listener.userId] = listenerFcmTokens;

      this.notify(this.listener.userId, 'cr', this.user);

      return true;
    } catch (e) {
      e.message += ` (METHOD : init)`;
      throw new Error(e);
    }
  }

  __load__() {
    this.log(`Loading chat (${this.id})`);
    if (this.started) {
      // seconds passed
      this.timePassed = (new Date().getTime() - parseInt(this.started)) / 1000;
      if (this.hasExpired()) this.end();
      this.startTimer();
    }
    this.update();
  }

  async start() {
    try {
      this.started = new Date();
      fdb.updateUserChat('started', this.user, this.listener, this.id);
      this.notify(this.user.userId, 'cra', this.listener);
      this.update();
      await this.updateSession('start');
      this.startTimer();
      return true;
    } catch (e) {
      e.message += ` (METHOD : start)`;

      this.error(e);
      throw new Error(e);
    }
  }

  continue() {
    this.chatDuration += 60;
    this.updateSession('continue');
    this.update();
  }

  hasExpired() {
    if (!this.started) return;
    this.timePassed = (new Date().getTime() - parseInt(this.started)) / 1000;
    if (this.timePassed >= this.chatDuration) return true;
    return false;
  }

  update() {
    this.log(`Updated chat`);
    if (this.ended)
      return AsyncStorage.setItem('currentchat', JSON.stringify('null'));

    AsyncStorage.setItem('currentchat', JSON.stringify(this));
  }

  async end() {
    try {
      AsyncStorage.setItem('currentchat', 'null');
      this.notify(this.listener.userId, 'exp', this.user);
      this.notify(this.user.userId, 'exp', this.listener);
      await this.updateSession('end');
      fdb.updateUserChat('expired', this.user, this.listener, this.id);
      if (this.timer) clearInterval(this.timer);
      this.timer = null;
      this.ended = true;
      return true;
    } catch (e) {
      e.message += ` (METHOD : end)`;

      this.error(e);
      throw new Error(e);
    }
  }

  async cancel() {
    this.log(
      'Attempting to cancel the chat ( Session : ' + this.sessionId + ') \n',
    );
    try {
      AsyncStorage.setItem('currentchat', 'null');
      this.notify(this.listener.userId, 'cancel', this.user);
      this.notify(this.user.userId, 'cancel', this.listener);
      await this.updateSession('cancel');
      fdb.updateUserChat('ended', this.user, this.listener, this.id);
      this.ended = true;
      this.update();
      return true;
    } catch (e) {
      e.message += ` (METHOD : cancel)`;

      this.error(e);
      throw new Error(e);
    }
  }

  async startTimer() {
    this.log('TIMER ATTEMPTED');
    if (this.timer)
      return this.warn('Attempted to start timer when it was already on');
    let date;
    this.timer = setInterval(() => {
      if (this.hasExpired()) return this.end();
      this.timePassed += 1;
      date = new Date(this.timePassed * 1000);
      let timeToDiplay =
        (date.getUTCMinutes().toString().length < 2
          ? '0' + date.getUTCMinutes().toString()
          : date.getUTCMinutes().toString()) +
        ':' +
        (date.getUTCSeconds().toString().length < 2
          ? '0' + date.getUTCSeconds().toString()
          : date.getUTCSeconds().toString());
      this.updateTimeCb(timeToDiplay);
    }, 1000);
  }

  async updateSession(status) {
    const params = {};

    function sessionTime() {
      let date = new Date();
      let months = [
        'Jan',
        'Feb',
        'Mar',
        'Apr',
        'May',
        'Jun',
        'Jul',
        'Aug',
        'Sep',
        'Oct',
        'Nov',
        'Dec',
      ];

      let year = date.getFullYear();
      let month = months[date.getMonth() - 1].toString();
      if (month.length < 2) month = '0' + month;
      let day = date.getDate();

      let hrs = date.getHours().toString();
      let mins = date.getMinutes().toString();
      let secs = date.getSeconds().toString();

      if (hrs.length < 2) hrs = '0' + hrs;
      if (mins.length < 2) mins = '0' + mins;
      if (secs.length < 2) secs = '0' + secs;

      return `${year}-${month}-${day}T${hrs}:${mins}:${secs}`;
    }

    switch (status) {
      case 'init':
        {
          if (this.sessionId)
            return this.warn(
              'Attempted init session while already having a session ID',
            );
          let response = await axios.post(
            `https://sayhey.co.in/api/sayhey/RequestListenerSession?listenerId=${this.listener.userId}&RequestType=2`,
            params,
            {
              headers: {
                'content-type': 'application/json',
                Authorization: `Bearer ${this.userToken}`,
              },
            },
          );
          if (response.data.success == true) {
            this.sessionId = response.data.data;
            this.log(' Session ID : ' + this.sessionId);
            AsyncStorage.setItem('sessionId', response.data.data);
          } else if (response.data.success == false) {
            // alert('Listener is not available at the Moment');
            throw new Error(
              'Could not create session id :\n' + JSON.stringify(response.data),
            );
          }
        }
        break;

      case 'cancel':
        {
          if (!this.sessionId)
            return this.warn(
              'Attempted to cancel session without initializing session id',
            );
          let response = await axios.post(
            `https://sayhey.co.in/api/sayhey/RequestListenerSessionCancel?sessionId=${this.sessionId}`,
            params,
            {
              headers: {
                'content-type': 'application/json',
                Authorization: `Bearer ${this.userToken}`,
              },
            },
          );

          if (response.success == true) {
            this.sessionId = response.data.data;
            AsyncStorage.setItem('sessionId', response.data.data);
            return true;
          } else if (response.success == false) {
            // alert('Listener is not available at the Moment');
            throw new Error(
              'Could not cancel session id :\n' + JSON.stringify(response.data),
            );
          }
        }
        break;

      case 'start': {
        if (!this.sessionId)
          return this.warn(
            'Attempted to start session without initializing session id',
          );

        let response = await axios.post(
          'https://sayhey.co.in/app/sayhey/UserChatSession',
          {
            SessionId: this.sessionId,
            SessionTime: sessionTime(),
            EndSession: false,
          },
          {
            headers: {
              'content-type': 'application/json',
              Authorization: `Bearer ${this.userToken}`,
            },
          },
        );

        if (response.data.success == true) {
          this.log('Session Started : ' + JSON.stringify(response.data));
          return true;
        } else {
          throw new Error(
            'Session failed to start :\n' + JSON.stringify(response.data),
          );
        }
      }

      case 'end':
        {
          if (!this.sessionId)
            return this.warn(
              'Attempted to end session without initializing session id',
            );

          let response = await axios.post(
            'https://sayhey.co.in/app/sayhey/UserChatSession',
            {
              SessionId: this.sessionId,
              SessionTime: sessionTime(),
              SessionType: 2,
              EndSession: true,
            },
            {
              headers: {
                'content-type': 'application/json',
                Authorization: `Bearer ${this.userToken}`,
              },
            },
          );

          if (response.data.success == true) {
            this.log('Session Ended : ' + JSON.stringify(response.data));
            return true;
          } else {
            throw new Error(
              'Session failed to end  :\n' + JSON.stringify(response.data),
            );
          }
        }
        break;

      case 'continue':
        {
          if (!this.sessionId)
            return this.warn(
              'Attempted to continue session without initializing session id',
            );

          let response = await axios.post(
            'https://sayhey.co.in/app/sayhey/UserChatSession',
            {
              SessionId: this.sessionId,
              SessionTime: sessionTime(),
              EndSession: false,
            },
            {
              headers: {
                'content-type': 'application/json',
                Authorization: `Bearer ${this.userToken}`,
              },
            },
          );

          if (response.data.success == true) {
            this.log('Session Continued : ' + JSON.stringify(response.data));
            return true;
          } else {
            throw new Error(
              'Session failed to continue :\n' + JSON.stringify(response.data),
            );
          }
        }
        break;

      default:
        this.error(
          `updateSession received unexpected parameter value (${status}) `,
        );
        return false;
    }

    this.update();
  }

  notify(targetId, type, user, data?) {
    /*
    @REQ BODY TO SEND
    {
    type : cr = CHAT REQUEST | cra = REQUEST ACCEPT | crd = REQUEST DECLINE  | msg = NEW MESSAGE | exp = CHAT EXPIRES,
    tokens : Array,
    from : Listener | User,
    data? : String
    }
    */
    if (typeof targetId == typeof {})
      throw new Error('Chat.notify only accepts string as target');
    if (typeof user !== typeof {})
      throw new Error('Chat.notify only accepts object as user');

    let tokens = this.fcmTokens[targetId];

    let params = {
      type: type,
      tokens: tokens,
      from: user,
      data: data ? data : false,
    };

    axios
      .post(notifAPI, params, {})
      .then(async response => {
        if (response.data.success == true) {
          this.log(`Notified user (${targetId})`);
        }
      })
      .catch(error => {
        this.error('Notify failed : ' + error.message);
      });
  }

  log(msg) {
    console.log('[CHAT HANDLER LOG] : ' + msg + '\n');
  }

  error(msg) {
    if (typeof msg == typeof new Error()) msg = msg.message;
    console.log('[CHAT HANDLER ERROR] : ' + msg + '\n');
    return false;
  }

  warn(msg) {
    if (typeof msg == typeof new Error()) msg = msg.message;
    console.log('[CHAT HANDLER WARNING] : ' + msg + '\n');
    return false;
  }
}
