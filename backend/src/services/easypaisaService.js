/**
 * EasyPaisa Payment Gateway Integration
 * Docs: EasyPaisa Open API / Easypay merchant onboarding portal
 *
 * Flow used: Server-initiated transaction request signed with HMAC-SHA256
 * using the merchant hash key, posted to Easypaisa's Confirm endpoint.
 */
const crypto = require('crypto');
const axios = require('axios');

const {
  EASYPAISA_STORE_ID,
  EASYPAISA_ACCOUNT_NUM,
  EASYPAISA_HASH_KEY,
  EASYPAISA_RETURN_URL,
  EASYPAISA_API_URL,
} = process.env;

function buildHash(payloadString) {
  return crypto.createHmac('sha256', EASYPAISA_HASH_KEY).update(payloadString).digest('base64');
}

/**
 * Initiate an EasyPaisa mobile account payment
 * @param {Object} opts
 * @param {string} opts.orderId - our unique internal reference
 * @param {number} opts.amount - amount in PKR
 * @param {string} opts.mobileAccountNo - donor's EasyPaisa account number (03XXXXXXXXX)
 * @param {string} opts.email - donor email
 */
async function initiateEasyPaisaPayment({ orderId, amount, mobileAccountNo, email }) {
  const postData = `amount=${amount}&orderRefNum=${orderId}&storeId=${EASYPAISA_STORE_ID}` +
    `&postBackURL=${EASYPAISA_RETURN_URL}&accountNum=${EASYPAISA_ACCOUNT_NUM}`;

  const merchantHashedReq = buildHash(postData);

  const payload = {
    orderRefNum: orderId,
    storeId: EASYPAISA_STORE_ID,
    transactionAmount: amount,
    transactionType: 'MA', // Mobile Account
    mobileAccountNo,
    emailAddress: email,
    postBackURL: EASYPAISA_RETURN_URL,
    merchantHashedReq,
  };

  const { data } = await axios.post(EASYPAISA_API_URL, payload, {
    headers: { 'Content-Type': 'application/json' },
    timeout: 15000,
  });

  return data;
}

module.exports = { initiateEasyPaisaPayment, buildHash };
