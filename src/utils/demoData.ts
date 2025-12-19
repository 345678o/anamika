// Demo data initialization for the MLRIT Sports Hub

export const initializeDemoData = () => {
  // Check if demo data already exists
  if (localStorage.getItem('mlrit_users')) {
    return;
  }

  // Demo users
  const demoUsers = [
    {
      id: '1',
      rollNumber: 'BT20CS001',
      email: 'student@mlrit.ac.in',
      firstName: 'Rahul',
      lastName: 'Kumar',
      phone: '+91 9876543210',
      studentType: 'BTech',
      year: '3',
      branch: 'Computer Science',
      password: 'password123',
      createdAt: '2024-01-15T10:00:00.000Z'
    },
    {
      id: '2',
      rollNumber: 'MB22001',
      email: 'priya.sharma@mlrit.ac.in',
      firstName: 'Priya',
      lastName: 'Sharma',
      phone: '+91 9876543211',
      studentType: 'MBA',
      year: '2',
      branch: 'Finance',
      password: 'password123',
      createdAt: '2024-01-16T11:00:00.000Z'
    },
    {
      id: '3',
      rollNumber: 'MD21001',
      email: 'amit.patel@mlrit.ac.in',
      firstName: 'Amit',
      lastName: 'Patel',
      phone: '+91 9876543212',
      studentType: 'Medical',
      year: '3',
      branch: 'MBBS',
      password: 'password123',
      createdAt: '2024-01-17T12:00:00.000Z'
    },
    {
      id: '4',
      rollNumber: 'BT21EE015',
      email: 'sneha.reddy@mlrit.ac.in',
      firstName: 'Sneha',
      lastName: 'Reddy',
      phone: '+91 9876543213',
      studentType: 'BTech',
      year: '3',
      branch: 'Electrical',
      password: 'password123',
      createdAt: '2024-01-18T13:00:00.000Z'
    },
    {
      id: '5',
      rollNumber: 'BT22ME020',
      email: 'vikram.singh@mlrit.ac.in',
      firstName: 'Vikram',
      lastName: 'Singh',
      phone: '+91 9876543214',
      studentType: 'BTech',
      year: '2',
      branch: 'Mechanical',
      password: 'password123',
      createdAt: '2024-01-19T14:00:00.000Z'
    }
  ];

  // Demo bookings
  const demoBookings = [
    {
      id: '1',
      userId: '1',
      sportType: 'badminton',
      facilityId: 'badminton-3',
      facilityNumber: 3,
      date: '2024-02-20',
      timeSlot: '16:00',
      duration: 2,
      status: 'confirmed',
      createdAt: '2024-02-15T10:00:00.000Z'
    },
    {
      id: '2',
      userId: '2',
      sportType: 'tennis',
      facilityId: 'tennis-2',
      facilityNumber: 2,
      date: '2024-02-21',
      timeSlot: '18:00',
      duration: 1,
      status: 'confirmed',
      createdAt: '2024-02-16T11:00:00.000Z'
    },
    {
      id: '3',
      userId: '1',
      sportType: 'basketball',
      facilityId: 'basketball-1',
      facilityNumber: 1,
      date: '2024-02-10',
      timeSlot: '17:00',
      duration: 1,
      status: 'completed',
      createdAt: '2024-02-08T15:00:00.000Z'
    },
    {
      id: '4',
      userId: '3',
      sportType: 'badminton',
      facilityId: 'badminton-1',
      facilityNumber: 1,
      date: '2024-02-22',
      timeSlot: '15:00',
      duration: 2,
      status: 'confirmed',
      createdAt: '2024-02-17T09:00:00.000Z'
    },
    {
      id: '5',
      userId: '4',
      sportType: 'volleyball',
      facilityId: 'volleyball-1',
      facilityNumber: 1,
      date: '2024-02-12',
      timeSlot: '19:00',
      duration: 1,
      status: 'completed',
      createdAt: '2024-02-10T16:00:00.000Z'
    },
    {
      id: '6',
      userId: '2',
      sportType: 'football',
      facilityId: 'football-1',
      facilityNumber: 1,
      date: '2024-02-25',
      timeSlot: '16:00',
      duration: 2,
      status: 'confirmed',
      createdAt: '2024-02-18T14:00:00.000Z'
    }
  ];

  // Store demo data in localStorage
  localStorage.setItem('mlrit_users', JSON.stringify(demoUsers));
  localStorage.setItem('mlrit_bookings', JSON.stringify(demoBookings));

  console.log('Demo data initialized successfully!');
  console.log('Demo login credentials:');
  console.log('Email: student@mlrit.ac.in');
  console.log('Password: password123');
};

export const clearDemoData = () => {
  localStorage.removeItem('mlrit_users');
  localStorage.removeItem('mlrit_bookings');
  localStorage.removeItem('mlrit_user');
  console.log('Demo data cleared successfully!');
};

// Initialize demo data when the module is imported
if (typeof window !== 'undefined') {
  initializeDemoData();
}