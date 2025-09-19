async function externallyValidateCookie(cookie) {
  await new Promise((resolve,reject) => setTimeout(()=>{resolve();}, 100)); // fake delay
  if (cookie !== 'valid_cookie') {
    throw new Error('Invalid cookies');
  }
}

async function cookieValidator(cookies) {
  try {
    await externallyValidateCookie(cookies.testCookie);
  } catch(err) {
    console.log(err);
    throw new Error('Invalid cookies');
  }
}

module.exports = cookieValidator