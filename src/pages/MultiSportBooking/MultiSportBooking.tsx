import React, { useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { useBooking } from '../../contexts/BookingContext';
import { SportType, Facility, TimeSlot } from '../../types';
import { getAllSports, getSportById, getFacilitiesBySport } from '../../data/sportsConfig';
import { format, addDays } from 'date-fns';
import './MultiSportBooking.css';

const MultiSportBooking: React.FC = () => {
  const { user } = useAuth();
  const { createBooking, getBookingsBySport, loading, error } = useBooking();
  
  const [selectedSport, setSelectedSport] = useState<SportType>('badminton');
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [selectedFacility, setSelectedFacility] = useState<Facility | null>(null);
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<string>('');
  const [duration, setDuration] = useState(1);
  const [bookingError, setBookingError] = useState('');
  const [bookingSuccess, setBookingSuccess] = useState('');

  const sports = getAllSports();
  const currentSport = getSportById(selectedSport);
  const facilities = getFacilitiesBySport(selectedSport);
  const sportBookings = getBookingsBySport(selectedSport);

  // Generate available dates (today + next 7 days)
  const availableDates = Array.from({ length: 8 }, (_, i) => {
    const date = addDays(new Date(), i);
    return date.toISOString().split('T')[0];
  });

  // Generate time slots based on sport operating hours
  const generateTimeSlots = (): TimeSlot[] => {
    if (!currentSport || !selectedFacility) return [];

    const slots: TimeSlot[] = [];
    const startHour = parseInt(currentSport.rules.operatingHours.start.split(':')[0]);
    const endHour = parseInt(currentSport.rules.operatingHours.end.split(':')[0]);

    for (let hour = startHour; hour < endHour; hour++) {
      const time = `${hour.toString().padStart(2, '0')}:00`;
      const isRestricted = checkTimeRestriction(hour, selectedFacility);
      const isBooked = isSlotBooked(selectedFacility.id, selectedDate, time);
      
      slots.push({
        time,
        available: !isBooked,
        restricted: isRestricted.restricted,
        restrictionReason: isRestricted.reason
      });
    }
    return slots;
  };

  const checkTimeRestriction = (hour: number, facility: Facility | null) => {
    if (!user || !facility || !currentSport?.rules.timeRestrictions) {
      return { restricted: false, reason: '' };
    }

    for (const restriction of currentSport.rules.timeRestrictions) {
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
    return sportBookings.some(booking => 
      booking.facilityId === facilityId &&
      booking.date === date &&
      booking.timeSlot === time &&
      booking.status === 'confirmed'
    );
  };

  const handleSportChange = (sportType: SportType) => {
    setSelectedSport(sportType);
    setSelectedFacility(null);
    setSelectedTimeSlot('');
    setDuration(1);
    setBookingError('');
    setBookingSuccess('');
  };

  const handleFacilitySelect = (facility: Facility) => {
    setSelectedFacility(facility);
    setSelectedTimeSlot('');
  };

  const handleBooking = async () => {
    if (!selectedFacility || !selectedTimeSlot) {
      setBookingError('Please select a facility and time slot');
      return;
    }

    setBookingError('');
    setBookingSuccess('');

    try {
      await createBooking({
        sportType: selectedSport,
        facilityId: selectedFacility.id,
        facilityNumber: selectedFacility.number,
        date: selectedDate,
        timeSlot: selectedTimeSlot,
        duration
      });

      setBookingSuccess(`${currentSport?.name} facility booked successfully!`);
      setSelectedFacility(null);
      setSelectedTimeSlot('');
      setDuration(1);
    } catch (err) {
      setBookingError(err instanceof Error ? err.message : 'Booking failed');
    }
  };

  const timeSlots = generateTimeSlots();

  return (
    <div className="multi-sport-booking-page">
      <div className="container">
        <div className="booking-header">
          <h1>Multi-Sport Facility Booking</h1>
          <p>Book facilities for various sports at MLRIT</p>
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
          {/* Sport Selection */}
          <div className="booking-section">
            <h3>Select Sport</h3>
            <div className="sports-grid">
              {sports.map(sport => (
                <button
                  key={sport.id}
                  className={`sport-card ${selectedSport === sport.id ? 'selected' : ''}`}
                  onClick={() => handleSportChange(sport.id)}
                >
                  <div className="sport-icon">{sport.icon}</div>
                  <div className="sport-name">{sport.name}</div>
                  <div className="sport-facilities">
                    {sport.facilities.length} {sport.facilities.length === 1 ? 'facility' : 'facilities'}
                  </div>
                </button>
              ))}
            </div>
          </div>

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

          {/* Facility Selection */}
          {selectedSport && (
            <div className="booking-section">
              <h3>Select {currentSport?.name} Facility</h3>
              <div className="facilities-grid">
                {facilities.map(facility => (
                  <button
                    key={facility.id}
                    className={`facility-card ${selectedFacility?.id === facility.id ? 'selected' : ''}`}
                    onClick={() => handleFacilitySelect(facility)}
                  >
                    <div className="facility-icon">{currentSport?.icon}</div>
                    <div className="facility-info">
                      <div className="facility-name">{facility.name}</div>
                      <div className="facility-capacity">
                        Capacity: {facility.capacity} players
                      </div>
                      {facility.equipment && (
                        <div className="facility-equipment">
                          {facility.equipment.slice(0, 2).join(', ')}
                          {facility.equipment.length > 2 && '...'}
                        </div>
                      )}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Time Slot Selection */}
          {selectedFacility && (
            <div className="booking-section">
              <h3>Select Time Slot</h3>
              <div className="operating-hours">
                <span>Operating Hours: {currentSport?.rules.operatingHours.start} - {currentSport?.rules.operatingHours.end}</span>
              </div>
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
          {selectedTimeSlot && currentSport && (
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
                  {Array.from({ length: currentSport.rules.maxDuration }, (_, i) => (
                    <option key={i + 1} value={i + 1}>
                      {i + 1} Hour{i > 0 ? 's' : ''}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          )}

          {/* Booking Summary */}
          {selectedFacility && selectedTimeSlot && currentSport && (
            <div className="booking-summary">
              <h3>Booking Summary</h3>
              <div className="summary-details">
                <div className="summary-item">
                  <span>Sport:</span>
                  <span>{currentSport.icon} {currentSport.name}</span>
                </div>
                <div className="summary-item">
                  <span>Date:</span>
                  <span>{format(new Date(selectedDate), 'EEEE, MMMM dd, yyyy')}</span>
                </div>
                <div className="summary-item">
                  <span>Facility:</span>
                  <span>{selectedFacility.name}</span>
                </div>
                <div className="summary-item">
                  <span>Time:</span>
                  <span>{selectedTimeSlot}</span>
                </div>
                <div className="summary-item">
                  <span>Duration:</span>
                  <span>{duration} hour{duration > 1 ? 's' : ''}</span>
                </div>
                <div className="summary-item">
                  <span>Capacity:</span>
                  <span>{selectedFacility.capacity} players</span>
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

        {/* Sport Rules */}
        {currentSport && (
          <div className="sport-rules">
            <h3>{currentSport.name} Booking Rules</h3>
            <ul>
              <li>Maximum {currentSport.rules.maxBookingsPerDay} booking{currentSport.rules.maxBookingsPerDay > 1 ? 's' : ''} per day</li>
              <li>Maximum duration: {currentSport.rules.maxDuration} hours</li>
              <li>Book at least {currentSport.rules.minAdvanceBooking} minutes in advance</li>
              <li>Cancel at least {currentSport.rules.cancellationDeadline} minutes before slot time</li>
              <li>Operating hours: {currentSport.rules.operatingHours.start} - {currentSport.rules.operatingHours.end}</li>
              {currentSport.rules.timeRestrictions && currentSport.rules.timeRestrictions.length > 0 && (
                <li>Time restrictions apply for certain student types</li>
              )}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};

export default MultiSportBooking;