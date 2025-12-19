import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Booking, BookingContextType, CreateBookingData, SportType } from '../types';
import { useAuth } from './AuthContext';
import { getSportById, getFacilityById } from '../data/sportsConfig';

const BookingContext = createContext<BookingContextType | undefined>(undefined);

export const useBooking = () => {
  const context = useContext(BookingContext);
  if (context === undefined) {
    throw new Error('useBooking must be used within a BookingProvider');
  }
  return context;
};

interface BookingProviderProps {
  children: ReactNode;
}

export const BookingProvider: React.FC<BookingProviderProps> = ({ children }) => {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { user } = useAuth();

  useEffect(() => {
    // Load bookings from localStorage on component mount
    const storedBookings = localStorage.getItem('mlrit_bookings');
    if (storedBookings) {
      try {
        setBookings(JSON.parse(storedBookings));
      } catch (err) {
        console.error('Error loading bookings:', err);
      }
    }
  }, []);

  const createBooking = async (bookingData: CreateBookingData): Promise<void> => {
    if (!user) {
      throw new Error('User must be logged in to create booking');
    }

    setLoading(true);
    setError(null);

    try {
      const sport = getSportById(bookingData.sportType);
      const facility = getFacilityById(bookingData.facilityId);
      
      if (!sport || !facility) {
        throw new Error('Invalid sport or facility selected');
      }

      // Validate booking rules for this sport
      const userTodayBookings = bookings.filter(
        b => b.userId === user.id && 
        b.sportType === bookingData.sportType &&
        b.date === bookingData.date && 
        b.status === 'confirmed'
      );

      if (userTodayBookings.length >= sport.rules.maxBookingsPerDay) {
        throw new Error(`You can only book ${sport.rules.maxBookingsPerDay} ${sport.name.toLowerCase()} facility per day`);
      }

      // Check duration limits
      if (bookingData.duration > sport.rules.maxDuration) {
        throw new Error(`Maximum booking duration for ${sport.name} is ${sport.rules.maxDuration} hours`);
      }

      // Check for conflicts
      const conflictingBooking = bookings.find(
        b => b.facilityId === bookingData.facilityId &&
        b.date === bookingData.date &&
        b.timeSlot === bookingData.timeSlot &&
        b.status === 'confirmed'
      );

      if (conflictingBooking) {
        throw new Error('This time slot is already booked');
      }

      // Check time restrictions based on student type and sport rules
      const bookingTime = parseInt(bookingData.timeSlot.split(':')[0]);
      
      if (sport.rules.timeRestrictions) {
        for (const restriction of sport.rules.timeRestrictions) {
          const startHour = parseInt(restriction.startTime.split(':')[0]);
          const endHour = parseInt(restriction.endTime.split(':')[0]);
          
          if (bookingTime >= startHour && bookingTime < endHour) {
            // Check if user type is restricted
            if (user.studentType && restriction.restrictedFor.includes(user.studentType)) {
              // Check if specific facilities are restricted
              if (!restriction.facilities || restriction.facilities.includes(bookingData.facilityNumber)) {
                throw new Error(restriction.reason);
              }
            }
          }
        }
      }

      // Check operating hours
      const operatingStart = parseInt(sport.rules.operatingHours.start.split(':')[0]);
      const operatingEnd = parseInt(sport.rules.operatingHours.end.split(':')[0]);
      
      if (bookingTime < operatingStart || bookingTime >= operatingEnd) {
        throw new Error(`${sport.name} facilities operate from ${sport.rules.operatingHours.start} to ${sport.rules.operatingHours.end}`);
      }

      const newBooking: Booking = {
        id: Date.now().toString(),
        userId: user.id,
        sportType: bookingData.sportType,
        facilityId: bookingData.facilityId,
        facilityNumber: bookingData.facilityNumber,
        date: bookingData.date,
        timeSlot: bookingData.timeSlot,
        duration: bookingData.duration,
        status: 'confirmed',
        createdAt: new Date().toISOString()
      };

      const updatedBookings = [...bookings, newBooking];
      setBookings(updatedBookings);
      localStorage.setItem('mlrit_bookings', JSON.stringify(updatedBookings));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Booking failed');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const cancelBooking = async (bookingId: string): Promise<void> => {
    setLoading(true);
    setError(null);

    try {
      const booking = bookings.find(b => b.id === bookingId);
      if (!booking) {
        throw new Error('Booking not found');
      }

      if (booking.userId !== user?.id) {
        throw new Error('You can only cancel your own bookings');
      }

      // Check if booking can be cancelled (at least 30 minutes before)
      const bookingDateTime = new Date(`${booking.date}T${booking.timeSlot}`);
      const now = new Date();
      const timeDiff = bookingDateTime.getTime() - now.getTime();
      const minutesDiff = timeDiff / (1000 * 60);

      if (minutesDiff < 30) {
        throw new Error('Bookings can only be cancelled at least 30 minutes before the slot time');
      }

      const updatedBookings = bookings.map(b => 
        b.id === bookingId ? { ...b, status: 'cancelled' as const } : b
      );
      
      setBookings(updatedBookings);
      localStorage.setItem('mlrit_bookings', JSON.stringify(updatedBookings));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Cancellation failed');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const getUserBookings = (sportType?: SportType): Booking[] => {
    if (!user) return [];
    const userBookings = bookings.filter(b => b.userId === user.id);
    return sportType ? userBookings.filter(b => b.sportType === sportType) : userBookings;
  };

  const getBookingsBySport = (sportType: SportType): Booking[] => {
    return bookings.filter(b => b.sportType === sportType);
  };

  const value: BookingContextType = {
    bookings,
    createBooking,
    cancelBooking,
    getUserBookings,
    getBookingsBySport,
    loading,
    error
  };

  return (
    <BookingContext.Provider value={value}>
      {children}
    </BookingContext.Provider>
  );
};