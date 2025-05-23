export const BaseUrl = 'https://staging.sayhey.co.in/api/';
export const BaseUrlSayhey = 'sayhey/';
export const BaseUrlDoctor = 'doctor/';

export const GenerateRazorPayOrder =
  BaseUrl + BaseUrlSayhey + 'GenerateRazorPayOrder?';

export const UpdateRazorPayOrderPayment =
  BaseUrl + BaseUrlSayhey + 'UpdateRazorPayOrderPayment';

export const GetActiveListenerList =
  BaseUrl + BaseUrlSayhey + 'GetActiveListenerList';

export const GetWalletBalance = BaseUrl + BaseUrlSayhey + 'GetWalletBalance';
export const AddFeedback = BaseUrl + BaseUrlSayhey + 'SaveFeedback';
export const BookListenerSession =
  BaseUrl + BaseUrlSayhey + 'RequestListenerSession?listenerId=';

export const CancelSessionRequest =
  BaseUrl + BaseUrlSayhey + 'RequestListenerSessionCancel?sessionId='; // 2023-12-14
export const AddSaveListenerRating =
  BaseUrl + BaseUrlSayhey + 'SaveListenerRating'; // 2023-12-15

export const GetWalletSessionDetails =
  BaseUrl + BaseUrlSayhey + 'GetUserLedger'; // 2023-12-15

export const CheckAppVersion = BaseUrl + BaseUrlSayhey + 'UserAppVersion'; // 2024-01-31

export const GetLanguageList = BaseUrl + BaseUrlDoctor + 'GetLanguageList'; // 2024-02-07
export const GetPostCommentListDeepLinking =
  BaseUrl + BaseUrlSayhey + 'getPostCommentListDeepLinking/'; // 2024-04-04

export const SeassionStartEnd =
  BaseUrl + BaseUrlSayhey + 'StartEndListenerSession'; // 2024-04-05

export const DeepLinkFirebaseUrl =
  'https://firebasedynamiclinks.googleapis.com/v1/shortLinks?key=AIzaSyDew8V8HS1YJZzV9t5GsgBzGMAT29nOTow'; // 2024-04-04

export default {
  BaseUrl,

  GenerateRazorPayOrder,
  UpdateRazorPayOrderPayment,
  GetActiveListenerList,
  GetWalletBalance,
  AddFeedback,
  BookListenerSession,
  CancelSessionRequest,
  AddSaveListenerRating,
  GetWalletSessionDetails,
  CheckAppVersion,
  GetLanguageList,
  DeepLinkFirebaseUrl,
  GetPostCommentListDeepLinking,
  SeassionStartEnd,
};

// Call cancel type
// 0. Reason unknown
// 1. Cancelled by user
// 2. Declined by user
// 3. Timeout at user
// 4. Declined by listener
// 5. Cancelled by server
// 6. User timeout at listener
// 7. Call cancelled due to network issues
