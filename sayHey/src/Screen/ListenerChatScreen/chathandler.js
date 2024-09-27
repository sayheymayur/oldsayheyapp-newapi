import { db } from "../../../firebase";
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
} from "firebase/firestore";

import { getUser } from "../../../utils/user";
import { parseTimeStamp, generateKey } from "../../../utils/chat";

import * as fdb from "../../../utils/firestore";
import axios from "axios";

import { Alert } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { ApiUrl } from "../../services";
import { appsFlyerLogEvent } from "../../services/AppsFlyerConfig";

const notifAPI = `https://notification.sayhey.co.in/chatnotification`;

const API_REQUEST_DELAY = 1 * 60 * 1000;
const USER_WAITING_TIME = 5 * 60 * 1000;
const INITIAL_CHAT_TIME = 5 * 60;

export class Chat {
  constructor(
    user,
    userToken,
    listener,
    duration = 5,
    updateTimeCb,
    expireSoonCb,
    updateWaitingTimeCb,
    startedAt?
  ) {
    if (!user.isChatInstance) {
      this.user = user;
      this.userToken = userToken;
      this.listener = listener;
      this.id = listener.userId + "@" + user.userId;
      this.created = new Date();
      this.started = startedAt ? startedAt : false;
      this.isChatInstance = true;

      this.timePassed = 0;
      this.timer = null;
      this.chatDuration = INITIAL_CHAT_TIME;
      this.extraDuration = 0;

      this.updateTimeCb = updateTimeCb;
      this.expireSoonCb = expireSoonCb;
      //  this.__init__(); // call this method at time of initializing chat instance
    } else {
      // If chat already created and stored in the local storage then
      // PASS EXISTING CHAT OBJECT AS ``user`` TO RESUME CHAT
      // timer update callback should be passed as ``userToken`` parameter

      console.log("OLD CHAT");
      this.user = user.user;
      this.userToken = user.userToken;
      this.isChatInstance = true;

      this.listener = user.listener;
      this.id = user.id;
      this.sessionId = user.sessionId;
      this.created = new Date(user.created);
      this.started = user.started;
      this.fcmTokens = user.fcmTokens ? user.fcmTokens : [];

      this.timePassed = user.timePassed;
      if (user.timer) clearInterval(user.timer);
      if (user.apiRequestTimer) clearInterval(user.apiRequestTimer);
      if (user.waitingTimer) clearInterval(user.waitingTimer);
      user.waitingTimer = null;
      user.timer = null;
      user.apiRequestTimer = null;
      this.waitingTimer = null;
      this.apiRequestTimer = null;
      this.timer = null;
      this.chatDuration = user.chatDuration;
      this.extraDuration = user.extraDuration;

      this.updateTimeCb = userToken; // in chat resume case, userToken should be the callback to update timer
      this.expireSoonCb = listener; // in chat resume case, listener should be the callback to show expire soon popup
      this.updateWaitingTimeCb = typeof duration == typeof 2 ? false : duration; // should be provided before chat starts

      this.__load__();
    }
  }

  async __init__() {
    try {
      this.log(`New Chat Initiated (${this.id})`);
      let key = generateKey(16);
      this.key = key;
      AsyncStorage.setItem("chatkey", key);
      this.log("Key Updated : " + key);
      try {
        await this.updateSession("init");
      } catch (e) {
        throw new Error(e);
      }

      fdb.updateFcmToken(this.user);
      //  fdb.updateFcmToken(this.listener);
      fdb.updateUserChat("pending", this.user, this.listener, this.id);
      let userFcmTokens = await fdb.getTargetFcmToken(this.user);
      let listenerFcmTokens = await fdb.getTargetFcmToken(this.listener);

      this.fcmTokens = {};

      this.fcmTokens[this.user.userId] = userFcmTokens ? userFcmTokens : [];
      this.fcmTokens[this.listener.userId] = listenerFcmTokens
        ? listenerFcmTokens
        : [];

      this.notify(this.listener.userId, "cr", this.user);
      this.update();

      return true;
    } catch (e) {
      e.message += ` (METHOD : init)`;
      throw new Error(e);
    }
  }

  /*
  @CHAT.load
  Should be called instead of "init" after creating chat object using localstorage's chat object
  */
  __load__() {
    let key = generateKey(16);
    this.key = key;
    AsyncStorage.setItem("chatkey", key);
    this.log("Key Updated : " + key);

    this.log(`Loading chat (${this.id})`);

    if (this.started) {
      this.log(`Started at : ${this.started}`);

      // seconds passed
      this.timePassed = (new Date().getTime() - parseInt(this.started)) / 1000;
      if (this.hasExpired()) {
        this.end().catch(e => {
          Alert.alert(
            "Error",
            e.message + ", please retry again.",
            [{ text: "OK", onPress: () => null }],
            { cancelable: false }
          );
        });
        return;
      }
      this.startTimer();
    }
    this.update();
  }

  async start() {
    if (this.started)
      return this.warn(
        "Attempted to start the chat when it was already started"
      );

    let isLegit = await this.isLegit();
    this.log("IS LEGIT : " + JSON.stringify(isLegit));
    if (!isLegit)
      return this.warn("Attempted to start an invalid chat instance");
    try {
      this.started = new Date().getTime();

      try {
        await this.updateSession("start");
      } catch (e) {
        this.log(`API Request Failed : ${e.message}`);
        this.started = false;
        return;
      }

      clearInterval(this.waitingTimer);

      fdb.updateUserChat("started", this.user, this.listener, this.id);
      // this.notify(this.user.userId, 'cra', this.listener);
      this.update();
      this.startTimer();
      return true;
    } catch (e) {
      let msg = `Could not start chat instance (Chat.start()) \n ${e.message}`;

      this.error(msg);
      throw new Error(msg);
    }
  }

  async continue(time) {
    console.log(this);
    if (this.lastContinued) {
      let now = new Date().getTime();
      let diff = now - this.lastContinued;
      let max = 59 * 1000;
      if (diff < max)
        return this.warn("Tried to continue chat session within a sec");
    }
    if (this.ended) return this.warn("Cannot continue a chat that is ended");
    let lowBalance = await this.hasEnoughBalance();
    if (!lowBalance) {
      try {
        await this.end();
      } catch (e) {
        Alert.alert("Error", e.message, [{ text: "OK", onPress: () => null }], {
          cancelable: false,
        });
      }
      return;
    }
    this.lastContinued = new Date().getTime();
    this.chatDuration += INITIAL_CHAT_TIME;
    this.extraDuration += 1;
    this.updateSession("continue");
    this.update();

    if (this.apiRequestTimer) clearInterval(this.apiRequestTimer);
    /* this.apiRequestTimer = setInterval(() => {
      if (this.ended) return clearInterval(this.apiRequestTimer);
      this.log('Chat continue request sent to API ()');
      this.updateSession('continue');
    }, API_REQUEST_DELAY);
    */
    this.update();
  }

  hasExpired() {
    if (!this.started) return false;
    if (this.ended) return true;
    this.timePassed = (new Date().getTime() - parseInt(this.started)) / 1000;
    //let extraTime = this.chatDuration * this.extraDuration;
    //  this.log('EXTRA TIME : ' + extraTime);
    this.log(this.timePassed);
    if (this.timePassed >= this.chatDuration) return true;
    return false;
  }

  update() {
    this.log(`Updated chat`);
    if (this.ended) return AsyncStorage.setItem("currentchat", "null");

    AsyncStorage.setItem("currentchat", JSON.stringify(this));
  }

  async end() {
    try {
      let isLegit = await this.isLegit();
      if (!isLegit) return this.log(".load tried to end the chat");
      this.ended = true;
      this.update();
      try {
        await this.updateSession("end");
      } catch (e) {
        throw new Error(e);
      }
      AsyncStorage.setItem("currentchat", "null");
      this.notify(this.listener.userId, "exp", this.user);
      //  this.notify(this.user.userId, 'exp', this.listener);
      fdb.updateUserChat("expired", this.user, this.listener, this.id);
      if (this.timer) clearInterval(this.timer);
      if (this.apiRequestTimer) clearInterval(this.apiRequestTimer);
      this.apiRequestTimer = null;
      this.timer = null;
      if (this.updateTimeCb) this.updateTimeCb("00:00");
      this.expireSoonCb(false);
      this.update();
      return true;
    } catch (e) {
      let msg = `Could not end chat instance (Chat.end()) \n ${e.message}`;

      this.error(msg);
      throw new Error(msg);
    }
  }

  async cancel() {
    this.log(
      "Attempting to cancel the chat ( Session : " + this.sessionId + ") \n"
    );
    this.destroyTimers();
    if (this.ended) return this.update();
    try {
      AsyncStorage.setItem("currentchat", "null");

      this.notify(this.listener.userId, "cancel", this.user);
      //   this.notify(this.user.userId, 'cancel', this.listener);
      await this.updateSession("cancel");
      fdb.updateUserChat("expired", this.user, this.listener, this.id);
      this.ended = true;
      this.destroyTimers();
      this.update();
      this.log(this.key);
      this.log("Chat cancelled (Session ID : " + this.sessionId);
      return true;
    } catch (e) {
      let msg = `Could not cancel chat instance (Chat.cancel()) \n ${e.message}`;

      this.error(msg);
      throw new Error(msg);
    }
  }

  async isLegit() {
    if (!this.key) return true;
    let key = await AsyncStorage.getItem("chatkey");
    if (key != this.key) {
      //  this.log(`Wrong instance was running (key found : ${this.key}, Valid Key : (${key}))` );
      this.destroyTimers();
      //  this.updateTimeCb = null;
      // this.expireSoonCb = null;
      return false;
    }
    return true;
  }
  async startTimer() {
    this.log("TIMER ATTEMPTED");
    // this.destroyTimers();
    if (!this.updateTimeCb)
      return this.warn("No time update function provided");
    if (this.timer)
      return this.warn("Attempted to start timer when it was already on");

    if (!this.started)
      return this.warn(
        "Attempted to start timer when the chat itself was not started"
      );

    let date;
    this.timer = setInterval(async () => {
      let isLegit = await this.isLegit();
      //  console.log('IS LEGIT : ' + JSON.stringify(isLegit));
      if (!isLegit) {
        clearInterval(this.timer);
        return;
      } else {
        if (this.hasExpired()) await this.continue();
        if (this.ended) return;
        this.timePassed =
          (new Date().getTime() - parseInt(this.started)) / 1000;

        // let extraTime = this.chatDuration * this.extraDuration;
        //  let duration = this.chatDuration + extraTime;
        let expSoon = Math.floor((this.chatDuration / 60) * (20 / 100));
        if (expSoon < 1) expSoon = 1;
        let timeRemaining = new Date(this.timePassed * 1000).getTime();
        let td = this.chatDuration * 1000;
        let exp = td;

        /*  this.log(
          'TOPUP : ' +
            Math.floor(Math.floor(exp - timeRemaining) / 1000) +
            ', ' +
            Math.floor(expSoon * 60 * 1000) / 1000,
        );
        */
        if (
          Math.floor(Math.floor(exp - timeRemaining) / 1000) ==
          Math.floor(expSoon * 60 * 1000) / 1000
        ) {
          if (!this.expireSoonCb) {
            this.warn("expireSoonCb callback was not provided");
          } else {
            this.expireSoonCb(true);
          }
        }
        date = new Date(exp - timeRemaining);
        let timeToDisplay =
          (date.getUTCMinutes().toString().length < 2
            ? "0" + date.getUTCMinutes().toString()
            : date.getUTCMinutes().toString()) +
          ":" +
          (date.getUTCSeconds().toString().length < 2
            ? "0" + date.getUTCSeconds().toString()
            : date.getUTCSeconds().toString());
        this.updateTimeCb(timeToDisplay);

        if (this.chatDuration > INITIAL_CHAT_TIME) {
          if (
            timeToDisplay.split(":")[1] == "00" &&
            timeToDisplay.split(":")[0] != "00"
          ) {
            this.updateSession("continue");
            this.log("Chat continue request sent to API (332)");
          }
        }
        //   console.log({ timeToDisplay });
      }
    }, 1000);

    this.log(`A TIMER INITIATED : \n ${this.id} ${this.started} ${this.timer}`);
  }

  async updateSession(status) {
    const params = {};

    function sessionTime() {
      let date = new Date();
      let months = [
        "Jan",
        "Feb",
        "Mar",
        "Apr",
        "May",
        "Jun",
        "Jul",
        "Aug",
        "Sep",
        "Oct",
        "Nov",
        "Dec",
      ];

      let year = date.getFullYear();
      let month = date.getMonth();
      if (month.toString().length < 2) month = "0" + (month + 1).toString();
      let day = date.getDate().toString();

      let hrs = date.getHours().toString();
      let mins = date.getMinutes().toString();
      let secs = date.getSeconds().toString();

      if (hrs.length < 2) hrs = "0" + hrs;
      if (mins.length < 2) mins = "0" + mins;
      if (secs.length < 2) secs = "0" + secs;
      if (day.length < 2) day = "0" + day;

      return `${year}-${month}-${day}T${hrs}:${mins}:${secs}`;
    }

    this.log("SESSION TIME : " + sessionTime());

    switch (status) {
      case "init":
        {
          if (this.sessionId)
            return this.warn(
              "Attempted init session while already having a session ID"
            );

          let response = await axios.post(
            `${ApiUrl.BaseUrl}sayhey/RequestListenerSession?listenerId=${this.listener.userId}&RequestType=2`,
            params,
            {
              headers: {
                "content-type": "application/json",
                Authorization: `Bearer ${this.userToken}`,
              },
            }
          );
          if (response.data.success == true) {
            this.sessionId = response.data.data;
            this.log(" Session ID : " + this.sessionId);
            AsyncStorage.setItem("sessionId", response.data.data);
          } else if (response.data.success == false) {
            // alert('Listener is not available at the Moment');
            throw new Error(
              "Could not create session id :\n" + JSON.stringify(response.data)
            );
          }
        }
        break;

      case "cancel":
        {
          if (!this.sessionId)
            return this.warn(
              "Attempted to cancel session without initializing session id"
            );
          let response = await axios.post(
            `${ApiUrl.BaseUrl}sayhey/RequestListenerSessionCancel?sessionId=${this.sessionId}`,
            params,
            {
              headers: {
                "content-type": "application/json",
                Authorization: `Bearer ${this.userToken}`,
              },
            }
          );

          if (response.success == true) {
            this.sessionId = response.data.data;
            AsyncStorage.setItem("sessionId", response.data.data);
            return true;
          } else if (response.success == false) {
            // alert('Listener is not available at the Moment');
            throw new Error(
              "Could not cancel session id :\n" + JSON.stringify(response.data)
            );
          }
        }
        break;

      case "start": {
        if (!this.sessionId)
          return this.warn(
            "Attempted to start session without initializing session id"
          );

        console.log("SESSION TIME : " + sessionTime());
        let response = await axios.post(
          `${ApiUrl.BaseUrl}sayhey/UserChatSession`,
          {
            SessionId: this.sessionId,
            SessionTime: sessionTime(),
            EndSession: false,
          },
          {
            headers: {
              "content-type": "application/json",
              Authorization: `Bearer ${this.userToken}`,
            },
          }
        );

        if (response.data.success == true) {
          this.log("Session Started : " + JSON.stringify(response.data));
          // AppsFlyerTracking
          appsFlyerLogEvent({ eventName: "ChatSessionStarted" });
          return true;
        } else {
          throw new Error(
            "Session failed to start :\n" + JSON.stringify(response.data)
          );
        }
      }

      case "end":
        {
          if (!this.sessionId)
            return this.warn(
              "Attempted to end session without initializing session id"
            );

          let response = await axios.post(
            `${ApiUrl.BaseUrl}sayhey/UserChatSession`,
            {
              SessionId: this.sessionId,
              SessionTime: sessionTime(),
              SessionType: 2,
              EndSession: true,
            },
            {
              headers: {
                "content-type": "application/json",
                Authorization: `Bearer ${this.userToken}`,
              },
            }
          );

          if (response.data.success == true) {
            this.log("Session Ended : " + JSON.stringify(response.data));
            // AppsFlyerTracking
            appsFlyerLogEvent({ eventName: "ChatSessionEnded" });
            return true;
          } else {
            console.log(
              "Session failed to end  :\n" + JSON.stringify(response.data)
            );
          }
        }
        break;

      case "continue":
        {
          if (!this.sessionId)
            return this.warn(
              "Attempted to continue session without initializing session id"
            );

          let response = await axios.post(
            `${ApiUrl.BaseUrl}sayhey/UserChatSession`,
            {
              SessionId: this.sessionId,
              SessionTime: sessionTime(),
              EndSession: false,
            },
            {
              headers: {
                "content-type": "application/json",
                Authorization: `Bearer ${this.userToken}`,
              },
            }
          );

          if (response.data.success == true) {
            this.log("Session Continued : " + JSON.stringify(response.data));
            return true;
          } else {
            throw new Error(
              "Session failed to continue :\n" + JSON.stringify(response.data)
            );
          }
        }
        break;

      default:
        this.error(
          `updateSession received unexpected parameter value (${status}) `
        );
        return false;
    }

    this.update();
  }

  destroyTimers() {
    if (this.timer) clearInterval(this.timer);
    if (this.apiRequestTimer) clearInterval(this.apiRequestTimer);
    if (this.waitingTimer) clearInterval(this.waitingTimer);
    this.log("timers destroyed");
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
    this.log("Notify : " + targetId);
    if (typeof targetId == typeof {})
      return this.error("Chat.notify only accepts string as target");
    if (typeof user !== typeof {})
      return this.error("Chat.notify only accepts object as user");

    let tokens = this.fcmTokens ? this.fcmTokens[targetId] : [];

    this.log("Notifying : " + tokens);

    user.name = user.fullName;

    let params = {
      type: type,
      tokens: tokens,
      from: user,
      data: data ? data : false,
    };

    user.name = user.fullName;

    if (type == "exp") {
      type = "c";
      params = {
        type: "exp",
        tokens: tokens,
        from: user,
        data: data ? data : false,
        title: "Chat Expired",
        body: "Your chat session with " + user.fullName + " has expired!",
      };
    }

    if (type == "cancel") {
      type = "c";
      params = {
        type: "crc",
        tokens: tokens,
        from: user,
        data: data ? data : false,
        title: "Chat Cancelled",
        body: "Your chat session with " + user.fullName + " was cancelled!",
      };
    }

    axios
      .post(notifAPI, params, {})
      .then(async response => {
        if (response.data.success == true) {
          this.log(`Notified user (${targetId})`);
        }
      })
      .catch(error => {
        this.error("Notify failed : " + error.message);
      });
  }

  async hasEnoughBalance() {
    let response = await axios.get(ApiUrl.GetWalletBalance, {
      headers: {
        "content-type": "application/json",
        Authorization: `Bearer ${this.userToken}`,
      },
    });
    if (response.data.success == true) {
      // console.log(response.data);
      if (this.listener.userRate * 10 <= response.data.data.amount) {
        return true;
      } else {
        return false;
      }
    } else {
      throw new Error(response);
    }
  }

  destroy() {
    this.log("CHAT DESTROYED");
    this.updateSession("cancel");
    this.ended = true;
    this.update();
    this.destroyTimers();
  }

  log(msg) {
    console.log("[CHAT HANDLER LOG] : " + msg + "\n");
  }

  error(msg) {
    if (typeof msg == typeof new Error()) msg = msg.message;
    console.log("[CHAT HANDLER ERROR] : " + msg + "\n");
    return false;
  }

  warn(msg) {
    if (typeof msg == typeof new Error()) msg = msg.message;
    console.log("[CHAT HANDLER WARNING] : " + msg + "\n");
    return false;
  }
}
