// src/pages/user/BookingConfirmationPage.js
import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

const BookingConfirmationPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { booking, venue } = location.state || {};

  if (!booking) {
    navigate('/');
    return null;
  }

  const handleDownloadConfirmation = () => {
    // Create a simple text content for download
    const confirmationText = `
EVENTIFY - BOOKING CONFIRMATION
================================

Confirmation ID: ${booking.confirmationId}
Booking ID: ${booking.bookingId}

VENUE DETAILS:
Venue: ${venue.name}
Location: ${venue.location}
Date: ${booking.eventDate}
Time: ${booking.startTime} - ${booking.endTime}
Event Type: ${booking.eventType}
Guests: ${booking.guestCount}

CUSTOMER DETAILS:
Name: ${booking.customerDetails.name}
Email: ${booking.customerDetails.email}
Phone: ${booking.customerDetails.phone}

PAYMENT DETAILS:
Total Amount: ₹${booking.totalAmount.toLocaleString()}
Advance Paid: ₹${booking.advanceAmount.toLocaleString()}
Remaining: ₹${booking.remainingAmount.toLocaleString()}
Payment Method: ${booking.paymentMethod}

Special Requests: ${booking.specialRequests || 'None'}

Thank you for choosing Eventify!
Contact: support@eventify.com | +91-9876543210
    `;

    const element = document.createElement('a');
    const file = new Blob([confirmationText], { type: 'text/plain' });
    element.href = URL.createObjectURL(file);
    element.download = `Eventify_Booking_${booking.confirmationId}.txt`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100">
      {/* Header */}
      <div className="bg-white shadow-lg border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Booking Confirmed</h1>
              <p className="text-gray-600">Your venue has been successfully booked</p>
            </div>
            <button
              onClick={() => navigate('/')}
              className="text-green-600 hover:text-green-800 font-medium"
            >
              Back to Home
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Success Message */}
        <div className="bg-white rounded-lg shadow-xl p-8 text-center mb-8">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg className="w-10 h-10 text-green-600" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
            </svg>
          </div>
          
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Booking Confirmed!</h2>
          <p className="text-lg text-gray-600 mb-6">
            Your venue booking has been confirmed. We have sent a confirmation email to {booking.customerDetails.email}
          </p>
          
          <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
            <div className="flex justify-center items-center space-x-2">
              <span className="font-semibold text-green-800">Confirmation ID:</span>
              <span className="font-mono text-lg text-green-900 bg-white px-3 py-1 rounded border">
                {booking.confirmationId}
              </span>
            </div>
          </div>

          <div className="flex justify-center space-x-4">
            <button
              onClick={handleDownloadConfirmation}
              className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition font-medium flex items-center"
            >
              <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd"/>
              </svg>
              Download Confirmation
            </button>
            <button
              onClick={() => navigate('/user/dashboard')}
              className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition font-medium"
            >
              View My Bookings
            </button>
          </div>
        </div>

        {/* Booking Details */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Venue & Event Details */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-semibold mb-4 text-gray-900">Event Details</h3>
            
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600">Venue</span>
                <span className="font-medium">{venue.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Location</span>
                <span className="font-medium">{venue.location}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Event Date</span>
                <span className="font-medium">{booking.eventDate}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Time</span>
                <span className="font-medium">{booking.startTime} - {booking.endTime}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Event Type</span>
                <span className="font-medium capitalize">{booking.eventType}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Number of Guests</span>
                <span className="font-medium">{booking.guestCount}</span>
              </div>
              {booking.specialRequests && (
                <div className="pt-2 border-t">
                  <span className="text-gray-600 block mb-1">Special Requests</span>
                  <span className="text-sm text-gray-800">{booking.specialRequests}</span>
                </div>
              )}
            </div>
          </div>

          {/* Payment Details */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-semibold mb-4 text-gray-900">Payment Summary</h3>
            
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600">Total Amount</span>
                <span className="font-semibold">₹{booking.totalAmount.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-green-600">
                <span>Advance Paid</span>
                <span className="font-semibold">₹{booking.advanceAmount.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-orange-600">
                <span>Remaining Amount</span>
                <span className="font-semibold">₹{booking.remainingAmount.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Payment Method</span>
                <span className="font-medium capitalize">{booking.paymentMethod}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Payment Status</span>
                <span className="bg-green-100 text-green-800 px-2 py-1 rounded text-sm font-medium">
                  Paid
                </span>
              </div>
            </div>

            <div className="mt-4 p-4 bg-orange-50 border border-orange-200 rounded-lg">
              <p className="text-sm text-orange-800">
                <strong>Reminder:</strong> Please pay the remaining amount of ₹{booking.remainingAmount.toLocaleString()} on the event day.
              </p>
            </div>
          </div>
        </div>

        {/* Customer Details */}
        <div className="bg-white rounded-lg shadow-md p-6 mt-8">
          <h3 className="text-lg font-semibold mb-4 text-gray-900">Customer Information</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-3">
              <div>
                <span className="text-gray-600 block">Name</span>
                <span className="font-medium">{booking.customerDetails.name}</span>
              </div>
              <div>
                <span className="text-gray-600 block">Email</span>
                <span className="font-medium">{booking.customerDetails.email}</span>
              </div>
            </div>
            <div className="space-y-3">
              <div>
                <span className="text-gray-600 block">Phone</span>
                <span className="font-medium">{booking.customerDetails.phone}</span>
              </div>
              {booking.customerDetails.alternatePhone && (
                <div>
                  <span className="text-gray-600 block">Alternate Phone</span>
                  <span className="font-medium">{booking.customerDetails.alternatePhone}</span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Next Steps */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mt-8">
          <h3 className="text-lg font-semibold mb-4 text-blue-900">What's Next?</h3>
          
          <div className="space-y-3 text-blue-800">
            <div className="flex items-start space-x-3">
              <div className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold mt-0.5">1</div>
              <div>
                <p className="font-medium">Venue Confirmation</p>
                <p className="text-sm text-blue-700">The venue owner will confirm your booking within 24 hours.</p>
              </div>
            </div>
            
            <div className="flex items-start space-x-3">
              <div className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold mt-0.5">2</div>
              <div>
                <p className="font-medium">Pre-Event Coordination</p>
                <p className="text-sm text-blue-700">Our team will contact you 2-3 days before the event to coordinate details.</p>
              </div>
            </div>
            
            <div className="flex items-start space-x-3">
              <div className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold mt-0.5">3</div>
              <div>
                <p className="font-medium">Event Day</p>
                <p className="text-sm text-blue-700">Enjoy your event! Pay the remaining amount on the event day.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Support Information */}
        <div className="bg-white rounded-lg shadow-md p-6 mt-8 text-center">
          <h3 className="text-lg font-semibold mb-4 text-gray-900">Need Help?</h3>
          
          <p className="text-gray-600 mb-4">
            If you have any questions about your booking, please don't hesitate to contact us.
          </p>
          
          <div className="flex justify-center space-x-6">
            <div className="text-center">
              <div className="text-blue-600 font-medium">Phone</div>
              <div className="text-gray-900">+91-9876543210</div>
            </div>
            <div className="text-center">
              <div className="text-blue-600 font-medium">Email</div>
              <div className="text-gray-900">support@eventify.com</div>
            </div>
            <div className="text-center">
              <div className="text-blue-600 font-medium">Hours</div>
              <div className="text-gray-900">9 AM - 9 PM</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookingConfirmationPage;
