export const BaseUrl = 'https://staging.sayhey.co.in/api/';

export default {
  BaseUrl,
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
