// const Url = "https://admin.sayhey.co.in/api/";
// const webUrl = 'https://admin.sayhey.co.in';
// const imageUrl = 'https://admin.sayhey.co.in/uploads/';
// const noImageUrl = 'https://admin.sayhey.co.in/img/noimage.png';
const Url = 'https://staging.sayhey.co.in/api/';
const webUrl = 'https://sayhey.co.in';
const imageUrl = 'https://sayhey.co.in/uploads/';
const noImageUrl = 'https://sayhey.co.in/img/noimage.png';
const youApiKey = 'AIzaSyACi2rCpabmmYTC5FP_9ll3pOa_DbpndTg';
const coinUrl = '';
const token = '';
const Common = {
  getURL,
  getWebURL,
  getToken,
  getImageUrl,
  getCoinUrl,
  getNoImageUrl,
  getYoutubeApi,
};
function getURL() {
  const result = Url;
  return result;
}

function getWebURL() {
  const result = webUrl;
  return result;
}

function getToken() {
  const result = token;
  return result;
}

function getImageUrl() {
  const result = imageUrl;
  return result;
}

function getCoinUrl() {
  const result = coinUrl;
  return result;
}
function getNoImageUrl() {
  const result = noImageUrl;
  return result;
}
function getYoutubeApi() {
  const result = youApiKey;
  return result;
}

export default Common;
