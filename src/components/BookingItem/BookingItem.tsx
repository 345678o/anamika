import React from 'react';
import { Booking } from '../../types';
import { getSportById, getFacilityById } from '../../data/sportsConfig';
import { format } from 'date-fns';
import './BookingItem.css';

interface BookingItemProps {
  booking: Booking;
  onCancel?: (bookingId: string) => void;
  canCancel?: boolean;
}

const BookingItem: React.FC<BookingItemProps> = ({ booking, onCancel, canCancel = false }) => {
  const sport = getSportById(booking.sportType);
  const facility = getFacilityById(booking.facilityId);

  const handleCancel = () => {
    if (onCancel && window.confirm('Are you sure you want to cancel this booking?')) {
      onCancel(booking.id);
    }
  };

  return (
    <div className="booking-item">
      <div className="booking-info">
        <div className="booking-facility">
          <span className="facility-icon">{sport?.icon || '🏸'}</span>
          <div className="facility-details">
            <span className="facility-name">
              {facility?.name || `${sport?.name} Facility ${booking.facilityNumber}`}
            </span>
            <span className="sport-name">{sport?.name || 'Unknown Sport'}</span>
          </div>
        </div>
        <div className="booking-details">
          <div className="booking-date">
            {format(new Date(booking.date), 'EEEE, MMMM dd, yyyy')}
          </div>
          <div className="booking-time">
            {booking.timeSlot} ({booking.duration} hour{booking.duration > 1 ? 's' : ''})
          </div>
        </div>
      </div>
      <div className="booking-actions">
        <span className={`booking-status ${booking.status}`}>
          {booking.status}
        </span>
        {canCancel && onCancel && (
          <button
            onClick={handleCancel}
            className="btn btn-danger btn-sm"
          >
            Cancel
          </button>
        )}
      </div>
    </div>
  );
};

export default BookingItem;