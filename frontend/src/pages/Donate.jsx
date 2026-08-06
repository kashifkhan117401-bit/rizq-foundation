import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import api from '../api/client';

const presetAmounts = [500, 1000, 2500, 5000, 10000];

export default function Donate() {
  const [searchParams] = useSearchParams();
  const campaignSlug = searchParams.get('campaign');

  const [step, setStep] = useState(1); // 1: details, 2: payment method, 3: confirm/result
  const [form, setForm] = useState({
    donorName: '',
    donorEmail: '',
    donorPhone: '',
    isAnonymous: false,
    donationType: campaignSlug ? 'campaign' : 'general',
    amount: 1000,
  });
  const [customAmount, setCustomAmount] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('meezan_bank_transfer');
  const [campaignId, setCampaignId] = useState(null);
  const [donation, setDonation] = useState(null);
  const [bankDetails, setBankDetails] = useState(null);
  const [receiptFile, setReceiptFile] = useState(null);
  const [bankTxnReference, setBankTxnReference] = useState('');
  const [walletNumber, setWalletNumber] = useState('');
  const [cnicLast6, setCnicLast6] = useState('');
  const [paymentInfoVisible, setPaymentInfoVisible] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    if (campaignSlug) {
      api.get(`/campaigns/${campaignSlug}`).then((res) => setCampaignId(res.data._id)).catch(() => {});
    }
    api.get('/payments/bank-details').then((res) => setBankDetails(res.data)).catch(() => {});
  }, [campaignSlug]);

  const handleAmountSelect = (amt) => {
    setForm({ ...form, amount: amt });
    setCustomAmount('');
  };

  const submitDetails = async (e) => {
    e.preventDefault();
    setError('');
    if (!form.donorName || !form.donorEmail || !form.donorPhone) {
      setError('Please fill in all your details.');
      return;
    }
    const amount = customAmount ? Number(customAmount) : form.amount;
    if (!amount || amount < 1) {
      setError('Please enter a valid donation amount.');
      return;
    }
    setStep(2);
  };

  const startDonation = async () => {
    setLoading(true);
    setError('');
    try {
      const amount = customAmount ? Number(customAmount) : form.amount;
      const { data } = await api.post('/donations', {
        ...form,
        amount,
        campaign: campaignId,
        paymentMethod,
      });
      setDonation(data);
      setStep(3);
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const payWithJazzCash = async () => {
    setError('');
    if (!walletNumber || !cnicLast6) {
      return setError('Please enter your JazzCash mobile number and last 6 digits of CNIC.');
    }
    if (!/^03\d{9}$/.test(walletNumber)) {
      return setError('Please enter a valid Pakistani mobile number starting with 03.');
    }
    if (!/^\d{6}$/.test(cnicLast6)) {
      return setError('Please enter exactly 6 digits for your CNIC.');
    }
    setLoading(true);
    try {
      const { data } = await api.post('/payments/jazzcash/initiate', {
        transactionRefNo: donation.transactionRefNo,
        mobileNumber: walletNumber,
        cnicLast6,
      });
      if (data.donation.status === 'completed') {
        setSuccess('Payment successful! Jazak Allah Khair for your donation.');
      } else {
        setError('Payment could not be completed. Please try again or use another method.');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'JazzCash payment failed.');
    } finally {
      setLoading(false);
    }
  };

  const payWithEasyPaisa = async () => {
    setError('');
    if (!walletNumber) {
      return setError('Please enter your EasyPaisa account number.');
    }
    if (!/^03\d{9}$/.test(walletNumber)) {
      return setError('Please enter a valid Pakistani mobile number starting with 03.');
    }
    setLoading(true);
    try {
      const { data } = await api.post('/payments/easypaisa/initiate', {
        transactionRefNo: donation.transactionRefNo,
        mobileAccountNo: walletNumber,
      });
      if (data.donation.status === 'completed') {
        setSuccess('Payment successful! Jazak Allah Khair for your donation.');
      } else {
        setError('Payment could not be completed. Please try again or use another method.');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'EasyPaisa payment failed.');
    } finally {
      setLoading(false);
    }
  };

  const submitReceipt = async () => {
    if (!receiptFile) {
      setError('Please attach your payment screenshot.');
      return;
    }
    setLoading(true);
    setError('');
    try {
      const fd = new FormData();
      fd.append('receipt', receiptFile);
      fd.append('bankTxnReference', bankTxnReference);
      const { data } = await api.post(`/donations/${donation.transactionRefNo}/receipt`, fd, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      setSuccess('Payment confirmed! Jazak Allah Khair for your donation.');
      setDonation(data.donation || donation);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to upload payment screenshot.');
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="section max-w-lg text-center">
        <div className="w-16 h-16 rounded-full bg-green-100 text-green-600 flex items-center justify-center mx-auto mb-5 text-3xl">✓</div>
        <h1 className="text-2xl font-bold mb-3">Jazak Allah Khair!</h1>
        <p className="text-gray-600 mb-2">{success}</p>
        <p className="text-sm text-gray-400">Reference: {donation?.transactionRefNo}</p>
      </div>
    );
  }

  return (
    <div className="section max-w-2xl">
      <h1 className="text-3xl font-extrabold mb-2">Make a Donation</h1>
      <p className="text-gray-600 mb-8">Every contribution — big or small — brings hope to a family in need.</p>

      {/* Step indicator */}
      <div className="flex items-center gap-2 mb-8 text-sm">
        {['Your Details', 'Payment Method', 'Complete'].map((label, i) => (
          <div key={label} className={`flex items-center gap-2 ${i + 1 <= step ? 'text-primary font-semibold' : 'text-gray-400'}`}>
            <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs ${i + 1 <= step ? 'bg-primary text-white' : 'bg-gray-200'}`}>{i + 1}</span>
            {label}
            {i < 2 && <span className="w-8 h-px bg-gray-300 mx-1" />}
          </div>
        ))}
      </div>

      {error && <div className="bg-red-50 text-red-600 text-sm p-3 rounded-lg mb-5">{error}</div>}

      {step === 1 && (
        <form onSubmit={submitDetails} className="card p-6 space-y-5">
          <div>
            <label className="block text-sm font-medium mb-2">Select Amount (PKR)</label>
            <div className="flex flex-wrap gap-2 mb-3">
              {presetAmounts.map((amt) => (
                <button
                  type="button"
                  key={amt}
                  onClick={() => handleAmountSelect(amt)}
                  className={`px-4 py-2 rounded-lg border text-sm font-medium ${
                    !customAmount && form.amount === amt ? 'bg-primary text-white border-primary' : 'border-gray-300 hover:border-primary'
                  }`}
                >
                  {amt.toLocaleString()}
                </button>
              ))}
            </div>
            <input
              type="number"
              min="1"
              placeholder="Custom amount"
              value={customAmount}
              onChange={(e) => setCustomAmount(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-4 py-2.5"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Donation Type</label>
            <select
              value={form.donationType}
              onChange={(e) => setForm({ ...form, donationType: e.target.value })}
              className="w-full border border-gray-300 rounded-lg px-4 py-2.5"
            >
              <option value="general">General Donation</option>
              <option value="zakat">Zakat</option>
              <option value="sadqa">Sadqa</option>
              {campaignId && <option value="campaign">This Campaign</option>}
            </select>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <input
              placeholder="Full Name"
              value={form.donorName}
              onChange={(e) => setForm({ ...form, donorName: e.target.value })}
              className="border border-gray-300 rounded-lg px-4 py-2.5"
            />
            <input
              placeholder="Phone Number"
              value={form.donorPhone}
              onChange={(e) => setForm({ ...form, donorPhone: e.target.value })}
              className="border border-gray-300 rounded-lg px-4 py-2.5"
            />
          </div>
          <input
            type="email"
            placeholder="Email Address"
            value={form.donorEmail}
            onChange={(e) => setForm({ ...form, donorEmail: e.target.value })}
            className="w-full border border-gray-300 rounded-lg px-4 py-2.5"
          />

          <label className="flex items-center gap-2 text-sm text-gray-600">
            <input
              type="checkbox"
              checked={form.isAnonymous}
              onChange={(e) => setForm({ ...form, isAnonymous: e.target.checked })}
            />
            Donate anonymously
          </label>

          <button type="submit" className="btn-primary w-full">Continue</button>
        </form>
      )}

      {step === 2 && (
        <div className="card p-6 space-y-4">
          <p className="text-sm text-gray-600 mb-2">Choose your preferred payment method:</p>
          {[
            { id: 'jazzcash', label: 'JazzCash', desc: 'Pay instantly from your JazzCash mobile wallet.' },
            { id: 'easypaisa', label: 'EasyPaisa', desc: 'Pay instantly from your EasyPaisa mobile account.' },
            { id: 'meezan_bank_transfer', label: 'Meezan Bank Transfer', desc: 'Transfer directly and upload your receipt.' },
          ].map((m) => (
            <label
              key={m.id}
              className={`flex items-start gap-3 border rounded-lg p-4 cursor-pointer ${
                paymentMethod === m.id ? 'border-primary bg-teal-50' : 'border-gray-200'
              }`}
            >
              <input
                type="radio"
                name="paymentMethod"
                checked={paymentMethod === m.id}
                onChange={() => setPaymentMethod(m.id)}
                className="mt-1"
              />
              <div>
                <p className="font-semibold">{m.label}</p>
                <p className="text-sm text-gray-500">{m.desc}</p>
              </div>
            </label>
          ))}

          <div className="flex gap-3 pt-2">
            <button onClick={() => setStep(1)} className="flex-1 border border-gray-300 rounded-lg py-3 font-semibold">
              Back
            </button>
            <button onClick={startDonation} disabled={loading} className="btn-primary flex-1">
              {loading ? 'Please wait...' : 'Continue'}
            </button>
          </div>
        </div>
      )}

      {step === 3 && donation && (
        <div className="card p-6 space-y-5">
          <p className="text-sm text-gray-500">
            Reference: <span className="font-mono">{donation.transactionRefNo}</span> &middot; Amount: Rs. {donation.amount.toLocaleString()}
          </p>

          <div className="space-y-4">
            <button
              type="button"
              onClick={() => setPaymentInfoVisible(!paymentInfoVisible)}
              className="w-full bg-primary text-white rounded-lg px-4 py-3 font-semibold"
            >
              {paymentInfoVisible ? 'Hide payment details' : 'Show payment details'}
            </button>

            {paymentInfoVisible && (
              <div className="bg-gray-50 rounded-lg p-5 space-y-4 text-sm text-gray-700">
                {donation.paymentMethod === 'jazzcash' && (
                  <div className="space-y-2">
                    <p className="font-semibold">JazzCash Payment Details</p>
                    <p><strong>Number:</strong> 03072122111</p>
                    <p><strong>Name:</strong> Kashif Hafeez</p>
                    <p className="text-gray-500">Please send the donation amount to the above JazzCash wallet and upload a screenshot to confirm your payment.</p>
                  </div>
                )}
                {donation.paymentMethod === 'easypaisa' && (
                  <div className="space-y-2">
                    <p className="font-semibold">EasyPaisa Payment Details</p>
                    <p><strong>Number:</strong> 03057734343</p>
                    <p><strong>Name:</strong> Kashif Hafeez</p>
                    <p className="text-gray-500">Please send the donation amount to the above EasyPaisa wallet and upload a screenshot to confirm your payment.</p>
                  </div>
                )}
                {donation.paymentMethod === 'meezan_bank_transfer' && (
                  <div className="space-y-2">
                    <p className="font-semibold">Meezan Bank Transfer Details</p>
                    <p><strong>Account Number:</strong> 98380112167676</p>
                    <p><strong>Name:</strong> Kashif Hafeez</p>
                    <p className="text-gray-500">Please transfer the donation amount to the above account and upload your payment screenshot to confirm your payment.</p>
                  </div>
                )}
              </div>
            )}

            <div className="space-y-3">
              <input
                placeholder="Transaction Reference or Notes"
                value={bankTxnReference}
                onChange={(e) => setBankTxnReference(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-4 py-2.5"
              />
              <input
                type="file"
                accept="image/*,.pdf"
                onChange={(e) => setReceiptFile(e.target.files[0])}
                className="w-full border border-gray-300 rounded-lg px-4 py-2.5"
              />
              <button onClick={submitReceipt} disabled={loading} className="btn-accent w-full">
                {loading ? 'Confirming...' : 'Upload Screenshot & Confirm Payment'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
