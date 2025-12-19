export interface User {
  id: string;
  rollNumber: string;
  email: string;
  firstName: string;
  lastName: string;
  phone: string;
  studentType?: 'BTech' | 'MBA' | 'Medical';
  year: string;
  branch: string;
  createdAt: string;
  profilePicture?: string;
  isGoogleUser?: boolean;
}

export interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  register: (userData: RegisterData) => Promise<void>;
  loginWithGoogle: (googleUser: any) => Promise<void>;
  resetPassword: (email: string) => Promise<void>;
  confirmPasswordReset: (email: string, token: string, newPassword: string) => Promise<void>;
  logout: () => void;
  loading: boolean;
  error: string | null;
}

export interface RegisterData {
  rollNumber: string;
  email: string;
  firstName: string;
  lastName: string;
  phone: string;
  studentType: 'BTech' | 'MBA' | 'Medical';
  year: string;
  branch: string;
  password: string;
}

export type SportType = 'badminton' | 'tennis' | 'basketball' | 'volleyball' | 'cricket' | 'football';

export interface Sport {
  id: SportType;
  name: string;
  icon: string;
  description: string;
  facilities: Facility[];
  rules: SportRules;
}

export interface Facility {
  id: string;
  number: number;
  name: string;
  sportType: SportType;
  capacity: number;
  available: boolean;
  restrictions?: string[];
  equipment?: string[];
}

export interface SportRules {
  maxBookingsPerDay: number;
  maxDuration: number;
  minAdvanceBooking: number; // minutes
  cancellationDeadline: number; // minutes
  operatingHours: {
    start: string;
    end: string;
  };
  timeRestrictions?: TimeRestriction[];
}

export interface TimeRestriction {
  startTime: string;
  endTime: string;
  restrictedFor: ('BTech' | 'MBA' | 'Medical')[];
  facilities?: number[]; // specific facility numbers, if empty applies to all
  reason: string;
}

export interface Booking {
  id: string;
  userId: string;
  sportType: SportType;
  facilityId: string;
  facilityNumber: number;
  date: string;
  timeSlot: string;
  duration: number;
  status: 'confirmed' | 'cancelled' | 'completed';
  createdAt: string;
}

export interface BookingContextType {
  bookings: Booking[];
  createBooking: (bookingData: CreateBookingData) => Promise<void>;
  cancelBooking: (bookingId: string) => Promise<void>;
  getUserBookings: (sportType?: SportType) => Booking[];
  getBookingsBySport: (sportType: SportType) => Booking[];
  loading: boolean;
  error: string | null;
}

export interface CreateBookingData {
  sportType: SportType;
  facilityId: string;
  facilityNumber: number;
  date: string;
  timeSlot: string;
  duration: number;
}

// Legacy interface for backward compatibility
export interface Court extends Facility {
  courtNumber?: number; // deprecated, use number instead
}

export interface TimeSlot {
  time: string;
  available: boolean;
  restricted?: boolean;
  restrictionReason?: string;
}

export interface Tournament {
  id: string;
  name: string;
  description: string;
  date: string;
  location: string;
  maxParticipants: number;
  currentParticipants: number;
  registrationDeadline: string;
  status: 'upcoming' | 'ongoing' | 'completed' | 'cancelled';
}

export interface TeamPlayer {
  id: string;
  name: string;
  email: string;
  skillLevel: 'Beginner' | 'Intermediate' | 'Advanced';
  availability: string[];
  lookingForTeam: boolean;
}

export interface Team {
  id: string;
  name: string;
  players: TeamPlayer[];
  createdBy: string;
  createdAt: string;
}