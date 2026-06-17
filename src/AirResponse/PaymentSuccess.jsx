import React, { useEffect, useState } from 'react';
import { CheckCircle, XCircle, Download, Home } from 'lucide-react';

const PaymentSuccess = () => {
  const [paymentData, setPaymentData] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getPaymentData = () => {
      // Query Params se data lo (GET)
      const urlParams = new URLSearchParams(window.location.search);
      let data = {};

      for (const [key, value] of urlParams.entries()) {
        data[key] = value;
      }

      // Agar POST data ho (rare case)
      if (Object.keys(data).length === 0) {
        try {
          // Future mein backend redirect ke liye
          console.log("POST data expected but not received");
        } catch (e) {}
      }

      setPaymentData(data);
      setLoading(false);
    };

    getPaymentData();
  }, []);

  const isSuccess = paymentData.status === 'success' || 
                    paymentData.status?.toLowerCase() === 'success';

  // ... (baaki code same rakh sakte ho)

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-gray-100 flex items-center justify-center p-4">
      <div className="max-w-lg w-full bg-white rounded-3xl shadow-2xl overflow-hidden">
        
        {/* Header */}
        <div className={`p-10 text-center ${isSuccess ? 'bg-gradient-to-br from-emerald-500 to-teal-600' : 'bg-gradient-to-br from-red-500 to-rose-600'}`}>
          <div className="mx-auto w-24 h-24 bg-white rounded-2xl flex items-center justify-center mb-6 shadow-xl">
            {isSuccess ? 
              <CheckCircle className="w-16 h-16 text-emerald-600" /> : 
              <XCircle className="w-16 h-16 text-red-600" />
            }
          </div>
          <h1 className="text-4xl font-bold text-white">
            {isSuccess ? 'Payment Successful!' : 'Payment Failed'}
          </h1>
          <p className="text-white/90 mt-2">{isSuccess ? 'Thank you for your booking' : 'Please try again'}</p>
        </div>

        {/* Details - Properly Bound */}
        <div className="p-8">
          <div className="bg-slate-50 rounded-2xl p-6 mb-8">
            <h3 className="font-semibold text-lg mb-5">Transaction Details</h3>
            
            <div className="space-y-5">
              <div className="flex justify-between">
                <span className="text-slate-600">Transaction ID</span>
                <span className="font-semibold">{paymentData.txnid || 'N/A'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Amount Paid</span>
                <span className="font-bold text-2xl text-emerald-600">₹{paymentData.amount || '0.00'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Customer Name</span>
                <span>{paymentData.firstname || ''} {paymentData.lastname || ''}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Email</span>
                <span>{paymentData.email || 'N/A'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Phone</span>
                <span>{paymentData.phone || 'N/A'}</span>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <button onClick={() => { /* download logic */ }} className="w-full py-4 border-2 border-slate-300 rounded-2xl font-semibold flex items-center justify-center gap-2">
              <Download size={20} /> Download Receipt
            </button>
            <button onClick={() => window.location.href = '/'} className="w-full py-4 bg-slate-800 text-white rounded-2xl font-semibold">
              Back to Home
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentSuccess;