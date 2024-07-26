export let getSelf = (local, listener) => {};

export let parser = message => {};

export let parseTimeStamp = (time, type) => {
  if (!time) return;
  switch (type) {
    //in the form "19:12"
    case 'time':
      return time
        .toDate()
        .toTimeString()
        .split(' ')[0]
        .split(':')
        .slice(0, 2)
        .join(':');

    case 'date':
      return time.toDate();
  }
};

function random(limit, prng) {
  if (!limit) limit = 2;
  //if (prng) return prng.next(limit);
  return Math.floor(Math.random() * limit);
}

export let generateKey = (bit, includeSpecialCharacter) => {
  var text = '';
  var possible =
    'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  if (includeSpecialCharacter)
    possible =
      'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+<>?{}|/';
  for (var i = 0; i < bit; i++)
    text += possible.charAt(random(possible.length));

  return text;
};

export let previousDays = {
  Sun: 'Sat',
  Sat: 'Fri',
  Fri: 'Thu',
  Thu: 'Wed',
  Wed: 'Tue',
  Tue: 'Mon',
  Mon: 'Sun',
};

export let datifyMessage = msg => {
  if (!msg.time || !msg.time?.seconds) return '';
  let date = Date();
  let msgDate = new Date(
    msg.time.seconds * 1000 + 5 * 60 * 60 * 1000 + 30 * 60 * 1000,
  );
  let msgDay = msgDate.toUTCString().replace(',', '').split(' ');
  let today = date.split(' ').slice(0, 4);

  let isToday = false;
  let isYesterday = false;
  let isSameMonth = false;
  let isSameYear = false;

  if (msgDay[2] == today[1]) isSameMonth = true;
  if (msgDay[3] == today[3]) isSameYear = true;

  if (
    msgDay[0] == today[0] &&
    msgDay[2] == today[1] &&
    msgDay[1] == today[2] &&
    msgDay[3] == today[3]
  )
    isToday = true;
  let yes = parseInt(msgDay[1]) == parseInt(today[2]) - 1;
  if (
    msgDay[0] == previousDays[today[0]] &&
    msgDay[2] == today[1] &&
    yes &&
    msgDay[3] == today[3]
  )
    isYesterday = true;

  //console.log(yes);
  let text = 'Today';
  if (isToday) text = 'Today';
  if (isYesterday) text = 'Yesterday';
  if (!isToday && !isYesterday) {
    if (isSameMonth && isSameYear) text = msgDay[0] + ' ' + msgDay[1];
    if (isSameYear && !isSameMonth) text = msgDay[2] + ' ' + msgDay[1];
    if (!isSameYear && !isSameMonth) text = msgDay[1] + ' ' + msgDay[3];
  }
  return text;
};
