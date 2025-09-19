// src/pages/user/BookingPage.js
import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

const BookingPage = () => {
  const navigate = useNavigate();
  const { venueId } = useParams();
  
  const [bookingData, setBookingData] = useState({
    venueId: venueId || '1',
    eventDate: '',
    startTime: '',
    endTime: '',
    eventType: '',
    guestCount: '',
    specialRequests: '',
    customerDetails: {
      name: '',
      email: '',
      phone: '',
      alternatePhone: '',
      address: ''
    }
  });

  const [currentStep, setCurrentStep] = useState(1);
  const [selectedAddons, setSelectedAddons] = useState([]);
  const [totalAmount, setTotalAmount] = useState(0);

  // Mock venue data
  const venue = {
    id: venueId || '1',
    name: 'Grand Palace Hall',
    location: 'Mumbai',
    pricePerDay: 50000,
    capacity: 500,
    images: ['venue1.jpg', 'venue2.jpg'],
    amenities: ['AC', 'Parking', 'Sound System', 'Stage']
  };

  const eventTypes = [
    { id: 'wedding', name: 'Wedding', icon: '💒', multiplier: 1.5 },
    { id: 'birthday', name: 'Birthday Party', icon: '🎂', multiplier: 1.0 },
    { id: 'corporate', name: 'Corporate Event', icon: '🏢', multiplier: 1.2 },
    { id: 'anniversary', name: 'Anniversary', icon: '💕', multiplier: 1.1 },
    { id: 'engagement', name: 'Engagement', icon: '💍', multiplier: 1.3 },
    { id: 'reception', name: 'Reception', icon: '🥂', multiplier: 1.4 },
    { id: 'conference', name: 'Conference', icon: '📊', multiplier: 1.1 },
    { id: 'other', name: 'Other', icon: '🎉', multiplier: 1.0 }
  ];

  const addons = [
    { id: 'decoration', name: 'Premium Decoration', price: 15000, icon: '🎨' },
    { id: 'catering', name: 'Catering Package', price: 800, icon: '🍽️', perPerson: true },
    { id: 'photography', name: 'Professional Photography', price: 25000, icon: '📸' },
    { id: 'dj', name: 'DJ & Sound System', price: 12000, icon: '🎵' },
    { id: 'lighting', name: 'Premium Lighting', price: 8000, icon: '💡' },
    { id: 'security', name: 'Security Service', price: 5000, icon: '🛡️' },
    { id: 'valet', name: 'Valet Parking', price: 3000, icon: '🚗' },
    { id: 'transport', name: 'Guest Transportation', price: 10000, icon: '🚌' }
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    if (name.startsWith('customer.')) {
      const field = name.split('.')[1];
      setBookingData(prev => ({
        ...prev,
        customerDetails: {
          ...prev.customerDetails,
          [field]: value
        }
      }));
    } else {
      setBookingData(prev => ({
        ...prev,
        [name]: value
      }));
    }
  };

  const calculateTotal = () => {
    let base = venue.pricePerDay;
    
    // Apply event type multiplier
    const selectedEventType = eventTypes.find(et => et.id === bookingData.eventType);
    if (selectedEventType) {
      base *= selectedEventType.multiplier;
    }

    // Add selected addons
    let addonTotal = 0;
    selectedAddons.forEach(addonId => {
      const addon = addons.find(a => a.id === addonId);
      if (addon) {
        if (addon.perPerson && bookingData.guestCount) {
          addonTotal += addon.price * parseInt(bookingData.guestCount);
        } else {
          addonTotal += addon.price;
        }
      }
    });

    const total = base + addonTotal;
    setTotalAmount(total);
    return total;
  };

  const handleAddonToggle = (addonId) => {
    setSelectedAddons(prev => 
      prev.includes(addonId) 
        ? prev.filter(id => id !== addonId)
        : [...prev, addonId]
    );
  };

  const handleNextStep = () => {
    if (currentStep < 4) {
      setCurrentStep(currentStep + 1);
      if (currentStep === 3) {
        calculateTotal();
      }
    }
  };

  const handlePrevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleBookingSubmit = () => {
    const booking = {
      ...bookingData,
      addons: selectedAddons,
      totalAmount: calculateTotal(),
      bookingId: 'BK' + Date.now(),
      status: 'pending',
      bookingDate: new Date().toISOString()
    };
    
    console.log('Booking submitted:', booking);
    navigate('/booking/payment', { state: { booking, venue } });
  };

  // Get today's date for min date restriction
  const today = new Date().toISOString().split('T')[0];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <div className="bg-white shadow-lg border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Book Venue</h1>
              <p className="text-gray-600">{venue.name} - {venue.location}</p>
            </div>
            <button
              onClick={() => navigate('/venues')}
              className="text-blue-600 hover:text-blue-800 font-medium"
            >
              ← Back to Venues
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Progress Indicator */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <div className="flex items-center justify-between">
            {['Event Details', 'Add-ons', 'Customer Info', 'Review & Pay'].map((step, index) => (
              <div key={index} className="flex items-center">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-medium ${
                    currentStep > index + 1
                      ? 'bg-green-600 text-white'
                      : currentStep === index + 1
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-200 text-gray-600'
                  }`}
                >
                  {currentStep > index + 1 ? '✓' : index + 1}
                </div>
                {index < 3 && (
                  <div className={`w-16 h-1 mx-2 ${currentStep > index + 1 ? 'bg-green-600' : 'bg-gray-200'}`} />
                )}
              </div>
            ))}
          </div>
          <div className="flex justify-between mt-2 text-xs text-gray-500">
            <span>Event Details</span>
            <span>Add-ons</span>
            <span>Customer Info</span>
            <span>Review & Pay</span>
          </div>
        </div>

        {/* Step 1: Event Details */}
        {currentStep === 1 && (
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-semibold mb-6 text-blue-700">Event Details</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Event Date *
                </label>
                <input
                  type="date"
                  name="eventDate"
                  value={bookingData.eventDate}
                  onChange={handleInputChange}
                  min={today}
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Number of Guests *
                </label>
                <input
                  type="number"
                  name="guestCount"
                  value={bookingData.guestCount}
                  onChange={handleInputChange}
                  min="1"
                  max={venue.capacity}
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder={`Max ${venue.capacity} guests`}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Start Time *
                </label>
                <input
                  type="time"
                  name="startTime"
                  value={bookingData.startTime}
                  onChange={handleInputChange}
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  End Time *
                </label>
                <input
                  type="time"
                  name="endTime"
                  value={bookingData.endTime}
                  onChange={handleInputChange}
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>

            <div className="mt-6">
              <label className="block text-sm font-medium text-gray-700 mb-4">
                Event Type *
              </label>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {eventTypes.map((type) => (
                  <button
                    key={type.id}
                    type="button"
                    onClick={() => setBookingData(prev => ({ ...prev, eventType: type.id }))}
                    className={`p-4 border border-gray-300 rounded-lg text-center hover:border-blue-500 transition ${
                      bookingData.eventType === type.id ? 'border-blue-500 bg-blue-50' : ''
                    }`}
                  >
                    <div className="text-2xl mb-2">{type.icon}</div>
                    <div className="font-medium text-sm">{type.name}</div>
                    <div className="text-xs text-gray-500">+{((type.multiplier - 1) * 100).toFixed(0)}%</div>
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Special Requests
              </label>
              <textarea
                name="specialRequests"
                value={bookingData.specialRequests}
                onChange={handleInputChange}
                rows="3"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Any special arrangements or requirements..."
              ></textarea>
            </div>

            <div className="flex justify-end mt-6">
              <button
                onClick={handleNextStep}
                disabled={!bookingData.eventDate || !bookingData.guestCount || !bookingData.eventType || !bookingData.startTime || !bookingData.endTime}
                className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition disabled:bg-gray-400 disabled:cursor-not-allowed"
              >
                Next: Add-ons
              </button>
            </div>
          </div>
        )}

        {/* Step 2: Add-ons */}
        {currentStep === 2 && (
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-semibold mb-6 text-blue-700">Select Add-on Services</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {addons.map((addon) => (
                <div
                  key={addon.id}
                  className={`border border-gray-300 rounded-lg p-4 cursor-pointer transition ${
                    selectedAddons.includes(addon.id) ? 'border-blue-500 bg-blue-50' : 'hover:border-blue-300'
                  }`}
                  onClick={() => handleAddonToggle(addon.id)}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="text-2xl">{addon.icon}</div>
                      <div>
                        <h4 className="font-medium text-gray-900">{addon.name}</h4>
                        <p className="text-sm text-gray-600">
                          ₹{addon.price.toLocaleString()}
                          {addon.perPerson ? ' per person' : ''}
                        </p>
                      </div>
                    </div>
                    <input
                      type="checkbox"
                      checked={selectedAddons.includes(addon.id)}
                      onChange={() => handleAddonToggle(addon.id)}
                      className="w-5 h-5 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="flex justify-between mt-6">
              <button
                onClick={handlePrevStep}
                className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition"
              >
                Previous
              </button>
              <button
                onClick={handleNextStep}
                className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
              >
                Next: Customer Info
              </button>
            </div>
          </div>
        )}

        {/* Step 3: Customer Information */}
        {currentStep === 3 && (
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-semibold mb-6 text-blue-700">Customer Information</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Full Name *
                </label>
                <input
                  type="text"
                  name="customer.name"
                  value={bookingData.customerDetails.name}
                  onChange={handleInputChange}
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter full name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email Address *
                </label>
                <input
                  type="email"
                  name="customer.email"
                  value={bookingData.customerDetails.email}
                  onChange={handleInputChange}
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter email address"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  name="customer.phone"
                  value={bookingData.customerDetails.phone}
                  onChange={handleInputChange}
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter phone number"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Alternate Phone
                </label>
                <input
                  type="tel"
                  name="customer.alternatePhone"
                  value={bookingData.customerDetails.alternatePhone}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Alternate contact number"
                />
              </div>
            </div>

            <div className="mt-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Address *
              </label>
              <textarea
                name="customer.address"
                value={bookingData.customerDetails.address}
                onChange={handleInputChange}
                required
                rows="3"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Enter complete address"
              ></textarea>
            </div>

            <div className="flex justify-between mt-6">
              <button
                onClick={handlePrevStep}
                className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition"
              >
                Previous
              </button>
              <button
                onClick={handleNextStep}
                disabled={!bookingData.customerDetails.name || !bookingData.customerDetails.email || !bookingData.customerDetails.phone || !bookingData.customerDetails.address}
                className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition disabled:bg-gray-400 disabled:cursor-not-allowed"
              >
                Review Booking
              </button>
            </div>
          </div>
        )}

        {/* Step 4: Review & Payment */}
        {currentStep === 4 && (
          <div className="space-y-6">
            {/* Booking Summary */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-lg font-semibold mb-6 text-blue-700">Booking Summary</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-medium text-gray-900 mb-3">Venue Details</h4>
                  <div className="space-y-2 text-sm text-gray-600">
                    <p><span className="font-medium">Venue:</span> {venue.name}</p>
                    <p><span className="font-medium">Location:</span> {venue.location}</p>
                    <p><span className="font-medium">Date:</span> {bookingData.eventDate}</p>
                    <p><span className="font-medium">Time:</span> {bookingData.startTime} - {bookingData.endTime}</p>
                    <p><span className="font-medium">Event Type:</span> {eventTypes.find(et => et.id === bookingData.eventType)?.name}</p>
                    <p><span className="font-medium">Guests:</span> {bookingData.guestCount}</p>
                  </div>
                </div>

                <div>
                  <h4 className="font-medium text-gray-900 mb-3">Customer Details</h4>
                  <div className="space-y-2 text-sm text-gray-600">
                    <p><span className="font-medium">Name:</span> {bookingData.customerDetails.name}</p>
                    <p><span className="font-medium">Email:</span> {bookingData.customerDetails.email}</p>
                    <p><span className="font-medium">Phone:</span> {bookingData.customerDetails.phone}</p>
                    {bookingData.customerDetails.alternatePhone && (
                      <p><span className="font-medium">Alt Phone:</span> {bookingData.customerDetails.alternatePhone}</p>
                    )}
                  </div>
                </div>
              </div>

              {selectedAddons.length > 0 && (
                <div className="mt-6">
                  <h4 className="font-medium text-gray-900 mb-3">Selected Add-ons</h4>
                  <div className="space-y-2">
                    {selectedAddons.map(addonId => {
                      const addon = addons.find(a => a.id === addonId);
                      return (
                        <div key={addonId} className="flex justify-between text-sm">
                          <span>{addon?.name}</span>
                          <span>₹{addon?.perPerson ? (addon.price * parseInt(bookingData.guestCount)).toLocaleString() : addon?.price.toLocaleString()}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Payment Summary */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-lg font-semibold mb-6 text-blue-700">Payment Summary</h3>
              
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span>Venue Base Price</span>
                  <span>₹{venue.pricePerDay.toLocaleString()}</span>
                </div>
                
                {bookingData.eventType && (
                  <div className="flex justify-between text-sm text-gray-600">
                    <span>Event Type Charges ({eventTypes.find(et => et.id === bookingData.eventType)?.name})</span>
                    <span>+₹{((eventTypes.find(et => et.id === bookingData.eventType)?.multiplier - 1) * venue.pricePerDay).toLocaleString()}</span>
                  </div>
                )}

                {selectedAddons.map(addonId => {
                  const addon = addons.find(a => a.id === addonId);
                  return (
                    <div key={addonId} className="flex justify-between text-sm text-gray-600">
                      <span>{addon?.name}</span>
                      <span>+₹{addon?.perPerson ? (addon.price * parseInt(bookingData.guestCount)).toLocaleString() : addon?.price.toLocaleString()}</span>
                    </div>
                  );
                })}

                <hr className="my-4" />
                
                <div className="flex justify-between text-lg font-semibold">
                  <span>Total Amount</span>
                  <span>₹{calculateTotal().toLocaleString()}</span>
                </div>
                
                <div className="flex justify-between text-sm text-green-600">
                  <span>Advance Payment (30%)</span>
                  <span>₹{(calculateTotal() * 0.3).toLocaleString()}</span>
                </div>
              </div>

              <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                <p className="text-sm text-yellow-800">
                  <strong>Payment Terms:</strong> Pay 30% advance now to confirm booking. Remaining 70% can be paid on the event day.
                </p>
              </div>
            </div>

            <div className="flex justify-between">
              <button
                onClick={handlePrevStep}
                className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition"
              >
                Previous
              </button>
              <button
                onClick={handleBookingSubmit}
                className="px-8 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition font-medium"
              >
                Proceed to Payment
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default BookingPage;
