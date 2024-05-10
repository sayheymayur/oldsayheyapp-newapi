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
