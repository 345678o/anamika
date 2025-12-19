import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User, AuthContextType, RegisterData } from '../types';

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Check for existing session on app load
    const storedUser = localStorage.getItem('mlrit_user');
    if (storedUser) {
      try {
        const userData = JSON.parse(storedUser);
        setUser(userData);
      } catch (err) {
        localStorage.removeItem('mlrit_user');
      }
    }
    setLoading(false);
  }, []);

  const login = async (email: string, password: string): Promise<void> => {
    setLoading(true);
    setError(null);
    
    try {
      // Simulate API call - replace with actual API integration
      const users = JSON.parse(localStorage.getItem('mlrit_users') || '[]');
      const user = users.find((u: any) => u.email === email && u.password === password);
      
      if (!user) {
        throw new Error('Invalid email or password');
      }

      // Remove password from user object before storing
      const { password: _, ...userWithoutPassword } = user;
      
      setUser(userWithoutPassword);
      localStorage.setItem('mlrit_user', JSON.stringify(userWithoutPassword));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Login failed');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const register = async (userData: RegisterData): Promise<void> => {
    setLoading(true);
    setError(null);
    
    try {
      // Simulate API call - replace with actual API integration
      const users = JSON.parse(localStorage.getItem('mlrit_users') || '[]');
      
      // Check if user already exists
      const existingUser = users.find((u: any) => 
        u.email === userData.email || u.rollNumber === userData.rollNumber
      );
      
      if (existingUser) {
        throw new Error('User with this email or roll number already exists');
      }

      const newUser = {
        id: Date.now().toString(),
        ...userData,
        createdAt: new Date().toISOString()
      };

      users.push(newUser);
      localStorage.setItem('mlrit_users', JSON.stringify(users));

      // Auto-login after registration
      const { password: _, ...userWithoutPassword } = newUser;
      setUser(userWithoutPassword);
      localStorage.setItem('mlrit_user', JSON.stringify(userWithoutPassword));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Registration failed');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const loginWithGoogle = async (googleUser: any): Promise<void> => {
    setLoading(true);
    setError(null);
    
    try {
      // Create user object from Google data
      const user: User = {
        id: googleUser.id,
        email: googleUser.email,
        firstName: googleUser.firstName,
        lastName: googleUser.lastName,
        rollNumber: `GOOGLE_${googleUser.id.slice(-6)}`, // Generate a roll number for Google users
        branch: 'External', // Default branch for Google users
        year: 'External',
        phone: '', // Will be empty for Google users
        studentType: 'BTech', // Default student type for Google users
        profilePicture: googleUser.profilePicture,
        isGoogleUser: true,
        createdAt: new Date().toISOString()
      };

      // Check if Google user already exists in local storage
      const users = JSON.parse(localStorage.getItem('mlrit_users') || '[]');
      const existingUserIndex = users.findIndex((u: any) => u.email === user.email && u.isGoogleUser);
      
      if (existingUserIndex >= 0) {
        // Update existing Google user
        users[existingUserIndex] = { ...users[existingUserIndex], ...user };
        localStorage.setItem('mlrit_users', JSON.stringify(users));
        setUser(users[existingUserIndex]);
        localStorage.setItem('mlrit_user', JSON.stringify(users[existingUserIndex]));
      } else {
        // Add new Google user
        users.push(user);
        localStorage.setItem('mlrit_users', JSON.stringify(users));
        setUser(user);
        localStorage.setItem('mlrit_user', JSON.stringify(user));
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Google login failed');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('mlrit_user');
    
    // Sign out from Google if user was logged in with Google
    if (user?.isGoogleUser && window.google) {
      window.google.accounts.id.disableAutoSelect();
    }
  };

  const resetPassword = async (email: string): Promise<void> => {
    setLoading(true);
    setError(null);
    
    try {
      // Check if user exists
      const users = JSON.parse(localStorage.getItem('mlrit_users') || '[]');
      const user = users.find((u: any) => u.email === email);
      
      if (!user) {
        throw new Error('No account found with this email address');
      }

      // In a real app, this would send an email with a reset link
      // For demo purposes, we'll simulate this and store a reset token
      const resetToken = Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
      const resetData = {
        email,
        token: resetToken,
        expires: Date.now() + 3600000, // 1 hour from now
      };

      // Store reset token (in real app, this would be in database)
      const resetTokens = JSON.parse(localStorage.getItem('mlrit_reset_tokens') || '[]');
      resetTokens.push(resetData);
      localStorage.setItem('mlrit_reset_tokens', JSON.stringify(resetTokens));

      // In a real app, send email here
      console.log(`Password reset link: ${window.location.origin}/reset-password?token=${resetToken}&email=${encodeURIComponent(email)}`);
      
      // For demo purposes, show the reset link in console
      alert(`Demo: Check console for reset link (in real app, this would be sent via email)`);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to send reset email');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const confirmPasswordReset = async (email: string, token: string, newPassword: string): Promise<void> => {
    setLoading(true);
    setError(null);
    
    try {
      // Validate reset token
      const resetTokens = JSON.parse(localStorage.getItem('mlrit_reset_tokens') || '[]');
      const resetData = resetTokens.find((r: any) => r.email === email && r.token === token);
      
      if (!resetData) {
        throw new Error('Invalid reset token');
      }

      if (Date.now() > resetData.expires) {
        throw new Error('Reset token has expired');
      }

      // Update user password
      const users = JSON.parse(localStorage.getItem('mlrit_users') || '[]');
      const userIndex = users.findIndex((u: any) => u.email === email);
      
      if (userIndex === -1) {
        throw new Error('User not found');
      }

      users[userIndex].password = newPassword;
      localStorage.setItem('mlrit_users', JSON.stringify(users));

      // Remove used reset token
      const updatedTokens = resetTokens.filter((r: any) => !(r.email === email && r.token === token));
      localStorage.setItem('mlrit_reset_tokens', JSON.stringify(updatedTokens));

    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to reset password');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const value: AuthContextType = {
    user,
    login,
    register,
    loginWithGoogle,
    resetPassword,
    confirmPasswordReset,
    logout,
    loading,
    error
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};