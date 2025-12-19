import React, { useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { useBooking } from '../../contexts/BookingContext';
import { Facility, TimeSlot } from '../../types';
import { getSportById, getFacilitiesBySport } from '../../data/sportsConfig';
import { format, addDays } from 'date-fns';
import './Booking.css';

const Booking: React.FC = () => {
  const { user } = useAuth();
  const { createBooking, getBookingsBySport, loading, error } = useBooking();
  
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [selectedCourt, setSelectedCourt] = useState<Facility | null>(null);
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<string>('');
  const [duration, setDuration] = useState(1);
  const [bookingError, setBookingError] = useState('');
  const [bookingSuccess, setBookingSuccess] = useState('');

  const sportType = 'badminton';
  const sport = getSportById(sportType);
  const allBadmintonBookings = getBookingsBySport(sportType);

  // Generate available dates (today + next 7 days)
  const availableDates = Array.from({ length: 8 }, (_, i) => {
    const date = addDays(new Date(), i);
    return date.toISOString().split('T')[0];
  });

  // Get badminton facilities
  const courts = getFacilitiesBySport(sportType);

  // Time slots based on sport operating hours
  const generateTimeSlots = (): TimeSlot[] => {
    if (!sport || !selectedCourt) return [];
    
    const slots: TimeSlot[] = [];
    const startHour = parseInt(sport.rules.operatingHours.start.split(':')[0]);
    const endHour = parseInt(sport.rules.operatingHours.end.split(':')[0]);
    
    for (let hour = startHour; hour < endHour; hour++) {
      const time = `${hour.toString().padStart(2, '0')}:00`;
      const isRestricted = checkTimeRestriction(hour, selectedCourt);
      
      slots.push({
        time,
        available: !isSlotBooked(selectedCourt.id, selectedDate, time),
        restricted: isRestricted.restricted,
        restrictionReason: isRestricted.reason
      });
    }
    return slots;
  };

  const checkTimeRestriction = (hour: number, facility: Facility | null) => {
    if (!user || !facility || !sport?.rules.timeRestrictions) {
      return { restricted: false, reason: '' };
    }

    for (const restriction of sport.rules.timeRestrictions) {
      const startHour = parseInt(restriction.startTime.split(':')[0]);
      const endHour = parseInt(restriction.endTime.split(':')[0]);

      if (hour >= startHour && hour < endHour) {
        if (user.studentType && restriction.restrictedFor.includes(user.studentType)) {
          if (!restriction.facilities || restriction.facilities.includes(facility.number)) {
            return { restricted: true, reason: restriction.reason };
          }
        }
      }
    }

    return { restricted: false, reason: '' };
  };

  const isSlotBooked = (facilityId: string, date: string, time: string) => {
    return allBadmintonBookings.some(booking => 
      booking.facilityId === facilityId &&
      booking.date === date &&
      booking.timeSlot === time &&
      booking.status === 'confirmed'
    );
  };

  const handleBooking = async () => {
    if (!selectedCourt || !selectedTimeSlot) {
      setBookingError('Please select a court and time slot');
      return;
    }

    setBookingError('');
    setBookingSuccess('');

    try {
      await createBooking({
        sportType: sportType,
        facilityId: selectedCourt.id,
        facilityNumber: selectedCourt.number,
        date: selectedDate,
        timeSlot: selectedTimeSlot,
        duration
      });

      setBookingSuccess('Badminton court booked successfully!');
      setSelectedCourt(null);
      setSelectedTimeSlot('');
      setDuration(1);
    } catch (err) {
      setBookingError(err instanceof Error ? err.message : 'Booking failed');
    }
  };

  const timeSlots = generateTimeSlots();

  return (
    <div className="booking-page">
      <div className="container">
        <div className="booking-header">
          <h1>Book a Badminton Court</h1>
          <p>Select your preferred date, court, and time slot</p>
        </div>

        {(bookingError || error) && (
          <div className="alert alert-error">
            {bookingError || error}
          </div>
        )}

        {bookingSuccess && (
          <div className="alert alert-success">
            {bookingSuccess}
          </div>
        )}

        <div className="booking-container">
          {/* Date Selection */}
          <div className="booking-section">
            <h3>Select Date</h3>
            <div className="date-grid">
              {availableDates.map(date => (
                <button
                  key={date}
                  className={`date-card ${selectedDate === date ? 'selected' : ''}`}
                  onClick={() => setSelectedDate(date)}
                >
                  <div className="date-day">
                    {format(new Date(date), 'EEE')}
                  </div>
                  <div className="date-number">
                    {format(new Date(date), 'dd')}
                  </div>
                  <div className="date-month">
                    {format(new Date(date), 'MMM')}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Court Selection */}
          <div className="booking-section">
            <h3>Select Court</h3>
            <div className="court-grid">
              {courts.map(court => (
                <button
                  key={court.id}
                  className={`court-card ${selectedCourt?.id === court.id ? 'selected' : ''}`}
                  onClick={() => setSelectedCourt(court)}
                >
                  <div className="court-icon">🏸</div>
                  <div className="court-name">{court.name}</div>
                  <div className="court-status">Available</div>
                </button>
              ))}
            </div>
          </div>

          {/* Time Slot Selection */}
          {selectedCourt && (
            <div className="booking-section">
              <h3>Select Time Slot</h3>
              <div className="time-grid">
                {timeSlots.map(slot => (
                  <button
                    key={slot.time}
                    className={`time-card ${
                      selectedTimeSlot === slot.time ? 'selected' : ''
                    } ${!slot.available ? 'booked' : ''} ${slot.restricted ? 'restricted' : ''}`}
                    onClick={() => !slot.restricted && slot.available && setSelectedTimeSlot(slot.time)}
                    disabled={!slot.available || slot.restricted}
                    title={slot.restrictionReason || (!slot.available ? 'Already booked' : '')}
                  >
                    <div className="time-slot">{slot.time}</div>
                    <div className="time-status">
                      {slot.restricted ? 'Restricted' : !slot.available ? 'Booked' : 'Available'}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Duration Selection */}
          {selectedTimeSlot && sport && (
            <div className="booking-section">
              <h3>Duration</h3>
              <div className="duration-selector">
                <label htmlFor="duration">Hours:</label>
                <select
                  id="duration"
                  value={duration}
                  onChange={(e) => setDuration(Number(e.target.value))}
                  className="form-control"
                >
                  {Array.from({ length: sport.rules.maxDuration }, (_, i) => (
                    <option key={i + 1} value={i + 1}>
                      {i + 1} Hour{i > 0 ? 's' : ''}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          )}

          {/* Booking Summary */}
          {selectedCourt && selectedTimeSlot && (
            <div className="booking-summary">
              <h3>Booking Summary</h3>
              <div className="summary-details">
                <div className="summary-item">
                  <span>Date:</span>
                  <span>{format(new Date(selectedDate), 'EEEE, MMMM dd, yyyy')}</span>
                </div>
                <div className="summary-item">
                  <span>Court:</span>
                  <span>{selectedCourt?.name}</span>
                </div>
                <div className="summary-item">
                  <span>Time:</span>
                  <span>{selectedTimeSlot}</span>
                </div>
                <div className="summary-item">
                  <span>Duration:</span>
                  <span>{duration} hour{duration > 1 ? 's' : ''}</span>
                </div>
              </div>
              
              <button
                onClick={handleBooking}
                className="btn btn-primary btn-large"
                disabled={loading}
              >
                {loading ? 'Booking...' : 'Confirm Booking'}
              </button>
            </div>
          )}
        </div>

        {/* Booking Rules */}
        {sport && (
          <div className="booking-rules">
            <h3>Badminton Booking Rules</h3>
            <ul>
              <li>Maximum {sport.rules.maxBookingsPerDay} booking per day per student</li>
              <li>Bookings must be made at least {sport.rules.minAdvanceBooking} minutes before slot time</li>
              <li>Cancellations allowed up to {sport.rules.cancellationDeadline} minutes before slot time</li>
              <li>Operating hours: {sport.rules.operatingHours.start} - {sport.rules.operatingHours.end}</li>
              <li>Maximum booking duration: {sport.rules.maxDuration} hours</li>
              {sport.rules.timeRestrictions && sport.rules.timeRestrictions.length > 0 && (
                <li>Time restrictions apply for certain student types during peak hours</li>
              )}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};

export default Booking;