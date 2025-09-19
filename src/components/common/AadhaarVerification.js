// src/components/common/AadhaarVerification.js
import React, { useState } from 'react';

const AadhaarVerification = ({ onVerificationComplete }) => {
  const [step, setStep] = useState(1);
  const [aadhaarData, setAadhaarData] = useState({
    aadhaarNumber: '',
    otp: '',
    isVerified: false,
    documentUploaded: false
  });

  const [document, setDocument] = useState(null);

  const handleAadhaarSubmit = (e) => {
    e.preventDefault();
    
    // Simulate Aadhaar validation
    if (aadhaarData.aadhaarNumber.length === 12 && /^\d+$/.test(aadhaarData.aadhaarNumber)) {
      // Send OTP simulation
      alert('OTP sent to your registered mobile number');
      setStep(2);
    } else {
      alert('Please enter a valid 12-digit Aadhaar number');
    }
  };

  const handleOtpVerification = (e) => {
    e.preventDefault();
    
    // Simulate OTP verification
    if (aadhaarData.otp === '123456') { // Mock OTP
      setAadhaarData(prev => ({ ...prev, isVerified: true }));
      setStep(3);
    } else {
      alert('Invalid OTP. Please try again. (Use 123456 for demo)');
    }
  };

  const handleDocumentUpload = (e) => {
    const file = e.target.files[0];
    if (file && (file.type === 'application/pdf' || file.type.startsWith('image/'))) {
      setDocument(file);
      setAadhaarData(prev => ({ ...prev, documentUploaded: true }));
      alert('Document uploaded successfully!');
      
      if (onVerificationComplete) {
        onVerificationComplete({
          aadhaarNumber: aadhaarData.aadhaarNumber,
          isVerified: true,
          document: file
        });
      }
    } else {
      alert('Please upload a valid PDF or image file');
    }
  };

  return (
    <div className="max-w-md mx-auto bg-white rounded-lg shadow-md p-6">
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-2">Aadhaar Verification</h3>
        <div className="flex items-center space-x-2">
          {[1, 2, 3].map((stepNumber) => (
            <React.Fragment key={stepNumber}>
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  step >= stepNumber
                    ? 'bg-green-600 text-white'
                    : 'bg-gray-200 text-gray-600'
                }`}
              >
                {stepNumber}
              </div>
              {stepNumber < 3 && (
                <div className={`flex-1 h-1 ${step > stepNumber ? 'bg-green-600' : 'bg-gray-200'}`} />
              )}
            </React.Fragment>
          ))}
        </div>
        <div className="flex justify-between text-xs text-gray-500 mt-2">
          <span>Enter Aadhaar</span>
          <span>Verify OTP</span>
          <span>Upload Document</span>
        </div>
      </div>

      {/* Step 1: Aadhaar Number */}
      {step === 1 && (
        <form onSubmit={handleAadhaarSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Aadhaar Number
            </label>
            <input
              type="text"
              value={aadhaarData.aadhaarNumber}
              onChange={(e) => setAadhaarData(prev => ({ ...prev, aadhaarNumber: e.target.value }))}
              maxLength="12"
              placeholder="Enter 12-digit Aadhaar number"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              required
            />
            <p className="text-xs text-gray-500 mt-1">
              Your Aadhaar information is secure and used only for verification
            </p>
          </div>
          
          <button
            type="submit"
            className="w-full bg-green-600 text-white py-2 px-4 rounded-lg hover:bg-green-700 transition font-medium"
          >
            Send OTP
          </button>
        </form>
      )}

      {/* Step 2: OTP Verification */}
      {step === 2 && (
        <form onSubmit={handleOtpVerification} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Enter OTP
            </label>
            <input
              type="text"
              value={aadhaarData.otp}
              onChange={(e) => setAadhaarData(prev => ({ ...prev, otp: e.target.value }))}
              maxLength="6"
              placeholder="Enter 6-digit OTP"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent text-center text-lg tracking-widest"
              required
            />
            <p className="text-xs text-gray-500 mt-1">
              OTP sent to mobile number linked with Aadhaar
            </p>
            <p className="text-xs text-green-600 mt-1">
              Demo: Use 123456 as OTP
            </p>
          </div>
          
          <div className="flex space-x-3">
            <button
              type="button"
              onClick={() => setStep(1)}
              className="flex-1 bg-gray-200 text-gray-700 py-2 px-4 rounded-lg hover:bg-gray-300 transition"
            >
              Back
            </button>
            <button
              type="submit"
              className="flex-1 bg-green-600 text-white py-2 px-4 rounded-lg hover:bg-green-700 transition font-medium"
            >
              Verify OTP
            </button>
          </div>
        </form>
      )}

      {/* Step 3: Document Upload */}
      {step === 3 && (
        <div className="space-y-4">
          <div className="text-center text-green-600 mb-4">
            <svg className="w-12 h-12 mx-auto mb-2" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
            </svg>
            <p className="font-medium">Aadhaar Verified Successfully!</p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Upload Aadhaar Document
            </label>
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
              <svg className="mx-auto h-12 w-12 text-gray-400" stroke="currentColor" fill="none" viewBox="0 0 48 48">
                <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <div className="mt-4">
                <label htmlFor="aadhaar-doc-upload" className="cursor-pointer">
                  <span className="mt-2 block text-sm font-medium text-gray-900">
                    Click to upload Aadhaar copy
                  </span>
                  <input 
                    id="aadhaar-doc-upload" 
                    name="aadhaar-doc-upload" 
                    type="file" 
                    className="sr-only" 
                    accept="image/*,application/pdf"
                    onChange={handleDocumentUpload}
                  />
                </label>
                <p className="mt-1 text-xs text-gray-500">PNG, JPG, PDF up to 10MB</p>
              </div>
            </div>
          </div>

          {aadhaarData.documentUploaded && (
            <div className="text-center text-green-600">
              <svg className="w-8 h-8 mx-auto mb-2" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
              </svg>
              <p className="font-medium">Verification Complete!</p>
              <p className="text-xs text-gray-500">Your account is now verified with Aadhaar</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default AadhaarVerification;
