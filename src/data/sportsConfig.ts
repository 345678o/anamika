import { Sport, SportType, Facility } from '../types';

export const sportsConfig: Record<SportType, Sport> = {
  badminton: {
    id: 'badminton',
    name: 'Badminton',
    icon: '🏸',
    description: 'Indoor badminton courts with professional setup',
    facilities: Array.from({ length: 10 }, (_, i) => ({
      id: `badminton-${i + 1}`,
      number: i + 1,
      name: `Badminton Court ${i + 1}`,
      sportType: 'badminton',
      capacity: 4,
      available: true,
      equipment: ['Net', 'Lighting', 'Wooden Floor']
    })),
    rules: {
      maxBookingsPerDay: 1,
      maxDuration: 3,
      minAdvanceBooking: 10,
      cancellationDeadline: 30,
      operatingHours: {
        start: '07:00',
        end: '22:00'
      },
      timeRestrictions: [
        {
          startTime: '13:00',
          endTime: '15:00',
          restrictedFor: ['BTech', 'MBA'],
          reason: 'Reserved for Medical students and faculty'
        },
        {
          startTime: '15:00',
          endTime: '18:00',
          restrictedFor: ['BTech', 'MBA'],
          facilities: [1, 2],
          reason: 'Courts 1-2 reserved for Medical students'
        },
        {
          startTime: '15:00',
          endTime: '18:00',
          restrictedFor: ['Medical'],
          facilities: [3, 4, 5, 6, 7, 8, 9, 10],
          reason: 'Courts 3-10 reserved for BTech/MBA students'
        }
      ]
    }
  },
  tennis: {
    id: 'tennis',
    name: 'Tennis',
    icon: '🎾',
    description: 'Outdoor tennis courts with synthetic surface',
    facilities: Array.from({ length: 4 }, (_, i) => ({
      id: `tennis-${i + 1}`,
      number: i + 1,
      name: `Tennis Court ${i + 1}`,
      sportType: 'tennis',
      capacity: 4,
      available: true,
      equipment: ['Net', 'Synthetic Surface', 'Floodlights']
    })),
    rules: {
      maxBookingsPerDay: 1,
      maxDuration: 2,
      minAdvanceBooking: 15,
      cancellationDeadline: 60,
      operatingHours: {
        start: '06:00',
        end: '20:00'
      }
    }
  },
  basketball: {
    id: 'basketball',
    name: 'Basketball',
    icon: '🏀',
    description: 'Indoor and outdoor basketball courts',
    facilities: [
      {
        id: 'basketball-1',
        number: 1,
        name: 'Indoor Basketball Court',
        sportType: 'basketball',
        capacity: 10,
        available: true,
        equipment: ['Hoops', 'Wooden Floor', 'Air Conditioning']
      },
      {
        id: 'basketball-2',
        number: 2,
        name: 'Outdoor Basketball Court A',
        sportType: 'basketball',
        capacity: 10,
        available: true,
        equipment: ['Hoops', 'Concrete Surface', 'Floodlights']
      },
      {
        id: 'basketball-3',
        number: 3,
        name: 'Outdoor Basketball Court B',
        sportType: 'basketball',
        capacity: 10,
        available: true,
        equipment: ['Hoops', 'Concrete Surface', 'Floodlights']
      }
    ],
    rules: {
      maxBookingsPerDay: 1,
      maxDuration: 2,
      minAdvanceBooking: 20,
      cancellationDeadline: 45,
      operatingHours: {
        start: '06:00',
        end: '21:00'
      }
    }
  },
  volleyball: {
    id: 'volleyball',
    name: 'Volleyball',
    icon: '🏐',
    description: 'Indoor volleyball court with professional setup',
    facilities: [
      {
        id: 'volleyball-1',
        number: 1,
        name: 'Indoor Volleyball Court',
        sportType: 'volleyball',
        capacity: 12,
        available: true,
        equipment: ['Net', 'Wooden Floor', 'Scoreboard']
      }
    ],
    rules: {
      maxBookingsPerDay: 1,
      maxDuration: 2,
      minAdvanceBooking: 15,
      cancellationDeadline: 30,
      operatingHours: {
        start: '07:00',
        end: '21:00'
      }
    }
  },
  cricket: {
    id: 'cricket',
    name: 'Cricket',
    icon: '🏏',
    description: 'Cricket ground and practice nets',
    facilities: [
      {
        id: 'cricket-1',
        number: 1,
        name: 'Main Cricket Ground',
        sportType: 'cricket',
        capacity: 22,
        available: true,
        equipment: ['Pitch', 'Boundary', 'Pavilion', 'Scoreboard']
      },
      {
        id: 'cricket-2',
        number: 2,
        name: 'Practice Nets Area',
        sportType: 'cricket',
        capacity: 8,
        available: true,
        equipment: ['Practice Nets', 'Bowling Machine', 'Artificial Pitch']
      }
    ],
    rules: {
      maxBookingsPerDay: 1,
      maxDuration: 4,
      minAdvanceBooking: 60,
      cancellationDeadline: 120,
      operatingHours: {
        start: '06:00',
        end: '18:00'
      }
    }
  },
  football: {
    id: 'football',
    name: 'Football',
    icon: '⚽',
    description: 'Football ground with natural grass',
    facilities: [
      {
        id: 'football-1',
        number: 1,
        name: 'Main Football Ground',
        sportType: 'football',
        capacity: 22,
        available: true,
        equipment: ['Goals', 'Natural Grass', 'Floodlights', 'Changing Rooms']
      }
    ],
    rules: {
      maxBookingsPerDay: 1,
      maxDuration: 3,
      minAdvanceBooking: 30,
      cancellationDeadline: 60,
      operatingHours: {
        start: '06:00',
        end: '19:00'
      }
    }
  }
};

export const getAllSports = (): Sport[] => {
  return Object.values(sportsConfig);
};

export const getSportById = (sportId: SportType): Sport | undefined => {
  return sportsConfig[sportId];
};

export const getFacilitiesBySport = (sportType: SportType): Facility[] => {
  return sportsConfig[sportType]?.facilities || [];
};

export const getFacilityById = (facilityId: string): Facility | undefined => {
  for (const sport of Object.values(sportsConfig)) {
    const facility = sport.facilities.find(f => f.id === facilityId);
    if (facility) return facility;
  }
  return undefined;
};