/**
 * JazzCash Payment Gateway Integration
 * Docs: https://sandbox.jazzcash.com.pk (Merchant Portal for API credentials)
 *
 * Flow used: Mobile Wallet (MWALLET) API - server to server.
 * For hosted checkout (HC) page instead, swap the endpoint to the HC transaction API
 * and build/submit an auto-posting HTML form to JazzCash's page.
 */
const crypto = require('crypto');
const axios = require('axios');

const {
  JAZZCASH_MERCHANT_ID,
  JAZZCASH_PASSWORD,
  JAZZCASH_INTEGRITY_SALT,
  JAZZCASH_RETURN_URL,
  JAZZCASH_API_URL,
} = process.env;

// Builds the HMAC-SHA256 secure hash JazzCash requires on every request
function buildSecureHash(params) {
  const sortedKeys = Object.keys(params).sort();
  const concatenated = sortedKeys.map((key) => params[key]).join('&');
  const stringToHash = `${JAZZCASH_INTEGRITY_SALT}&${concatenated}`;
  return crypto.createHmac('sha256', JAZZCASH_INTEGRITY_SALT).update(stringToHash).digest('hex');
}

function nowStamp(offsetMinutes = 0) {
  const d = new Date(Date.now() + offsetMinutes * 60 * 1000);
  const pad = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}${pad(d.getHours())}${pad(
    d.getMinutes()
  )}${pad(d.getSeconds())}`;
}

/**
 * Initiate a JazzCash Mobile Wallet transaction.
 * @param {Object} opts
 * @param {string} opts.txnRefNo - our unique internal reference (e.g. RIZQ-XXXX)
 * @param {number} opts.amount - amount in PKR (will be converted to paisas x100)
 * @param {string} opts.mobileNumber - donor's JazzCash mobile wallet number (03XXXXXXXXX)
 * @param {string} opts.cnicLast6 - last 6 digits of donor CNIC (JazzCash requirement)
 */
async function initiateJazzCashPayment({ txnRefNo, amount, mobileNumber, cnicLast6 }) {
  const txnDateTime = nowStamp();
  const expiry = nowStamp(60); // expiry set 1 hour ahead for gateway validity

  const baseParams = {
    pp_Version: '1.1',
    pp_TxnType: 'MWALLET',
    pp_Language: 'EN',
    pp_MerchantID: JAZZCASH_MERCHANT_ID,
    pp_SubMerchantID: '',
    pp_Password: JAZZCASH_PASSWORD,
    pp_BankID: '',
    pp_ProductID: '',
    pp_TxnRefNo: txnRefNo,
    pp_Amount: String(Math.round(amount * 100)), // paisas
    pp_TxnCurrency: 'PKR',
    pp_TxnDateTime: txnDateTime,
    pp_BillReference: 'RizqDonation',
    pp_Description: 'Donation to Rizq Foundation',
    pp_TxnExpiryDateTime: expiry,
    pp_ReturnURL: JAZZCASH_RETURN_URL,
    pp_SecureHash: '',
    ppmpf_1: mobileNumber,
    ppmpf_2: cnicLast6,
  };

  delete baseParams.pp_SecureHash;
  const secureHash = buildSecureHash(baseParams);
  const payload = { ...baseParams, pp_SecureHash: secureHash };

  const { data } = await axios.post(JAZZCASH_API_URL, payload, {
    headers: { 'Content-Type': 'application/json' },
    timeout: 15000,
  });

  return data; // contains pp_ResponseCode, pp_ResponseMessage, pp_TxnRefNo etc.
}

module.exports = { initiateJazzCashPayment, buildSecureHash };
